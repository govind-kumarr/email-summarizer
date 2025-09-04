import { parseGmailMessage } from "@/app/utils/google_message_formatting";
import {
  getGoogleMessage,
  getGoogleMessages,
} from "@/app/utils/google_messages_api";
import { getNewAccessToken } from "@/app/utils/google_oauth_functions";
import dbConnect from "@/lib/db";
import IntegrationModel from "@/models/integration_model";
import MessageModel from "@/models/message_model";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { limit, intId, nextPage } = await request.json();
    await dbConnect();
    console.log("Fetching messages for integration:", intId);
    if (!intId) {
      return NextResponse.json(
        { error: "No integration ID provided" },
        { status: 400 }
      );
    }
    const integration = await IntegrationModel.findById(intId);

    const now = new Date();
    if (integration?.expiresAt && integration.expiresAt < now) {
      const newTokenRes = await getNewAccessToken(integration.refreshToken);
      if (newTokenRes) {
        integration.accessToken = newTokenRes.access_token;
        integration.expiresAt = new Date(
          Date.now() + newTokenRes.expires_in * 1000
        );
        await integration.save();
      }
    }

    const { accessToken, googleUserId } = integration;

    const res = await getGoogleMessages(
      accessToken,
      googleUserId,
      limit,
      nextPage
    );

    const formattedMessages = [];
    let nextPageToken = null;

    if (res.status === 200) {
      const messageIds = res.data.messages;
      nextPageToken = res.data.nextPageToken || null;
      if (messageIds?.length >= 0) {
        for (let messageId of messageIds) {
          const exist = await MessageModel.findOne({
            messageId: messageId.id,
            googleUserId,
          });
          if (!exist) {
            const messageRes = await getGoogleMessage(
              accessToken,
              googleUserId,
              messageId.id
            );
            const messageData = messageRes.data;
            const formattedMessage = parseGmailMessage(
              messageData,
              googleUserId
            );
            if (!formattedMessage) continue;
            console.log("Saving new message:", formattedMessage);
            const newMessage = new MessageModel(formattedMessage);
            await newMessage.save();
            formattedMessages.push(newMessage);
            continue;
          }
          console.log("Already exist:", exist.messageId, exist.subject);
          formattedMessages.push(exist);
        }
      }
    }

    return NextResponse.json(
      {
        messages: formattedMessages,
        nextPageToken,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
  }
}

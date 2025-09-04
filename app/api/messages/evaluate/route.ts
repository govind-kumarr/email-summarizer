import { handleAttachment } from "@/app/utils/google_attachment_functions";
import { getGoogleMessageAttachment } from "@/app/utils/google_messages_api";
import { getNewAccessToken } from "@/app/utils/google_oauth_functions";
import dbConnect from "@/lib/db";
import IntegrationModel from "@/models/integration_model";
import MessageModel from "@/models/message_model";
import { ChatXAI } from "@langchain/xai";
import { NextResponse } from "next/server";
import {
  AIMessage,
  HumanMessage,
  SystemMessage,
  ToolMessage,
} from "@langchain/core/messages";
import {
  resumeParserPrompt,
  summarizerPrompt,
} from "@/app/prompts/evaluate_message_prompts";
import { StructuredOutputParser } from "@langchain/core/output_parsers";
import { z } from "zod";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import EvaluatedMessageModel from "@/models/evalutated_message_model";

const XAI_API_KEY = process.env.XAI_API_KEY;
const attachmentSummarizerModel = new ChatXAI({
  apiKey: XAI_API_KEY!,
  model: "grok-3",
  temperature: 0,
  maxRetries: 2,
});

const parser = StructuredOutputParser.fromZodSchema(
  z.object({
    education: z.array(
      z.object({
        degree: z.string().describe(""),
        institution: z.string(),
        graduationYear: z.string().optional(),
      })
    ),
    experience: z.array(
      z.object({
        job_title: z.string(),
        company: z.string(),
        start_date: z.string(),
        end_date: z.string().optional(),
      })
    ),
    email: z.string().email(),
    skills: z.array(z.string()),
    name: z.string(),
  })
);

const resumePraserPromptTemplate =
  ChatPromptTemplate.fromTemplate(resumeParserPrompt);

const resumeParserModel = new ChatXAI({
  temperature: 0,
  apiKey: process.env.XAI_API_KEY,
  model: "grok-3",
}).pipe(parser);

export async function POST(request: Request) {
  try {
    const { messageId, intId } = await request.json(); // In future user will send job id to evaluate against
    await dbConnect();
    console.log("Evaluating message:", messageId);
    const message = await MessageModel.findById(messageId);
    if (!message) {
      return NextResponse.json({ error: "Message not found" }, { status: 404 });
    }
    const integration = await IntegrationModel.findById(intId);
    if (!integration) {
      return NextResponse.json(
        { error: "Integration not found" },
        { status: 404 }
      );
    }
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

    const { accessToken } = integration;

    const { attachments, googleUserId } = message;
    let attachmentSummaries: string[] = [];
    if (attachments && attachments.length > 0) {
      console.log(`Message has ${attachments.length} attachments.`);
      for (let attachment of attachments) {
        const attachmentResponse = await getGoogleMessageAttachment(
          accessToken,
          googleUserId,
          message.messageId,
          attachment.attachmentId
        );
        const attachmentData = await handleAttachment(
          attachmentResponse,
          attachment
        );
        if (attachmentData && typeof attachmentData.content === "string") {
          console.log(
            `Summarizing attachment: ${attachment.fileName} (${attachment.mimeType})`
          );
          const attachmentSummary = await attachmentSummarizerModel.invoke([
            new SystemMessage(summarizerPrompt),
            new HumanMessage(`Attachment Content:\n${attachmentData.content}`),
          ]);
          attachmentSummaries.push(
            attachmentSummary?.content instanceof Array
              ? attachmentSummary?.content.join("\n")
              : (attachmentSummary.content as string)
          );
        }
      }
    }
    const newEvaluatedMessage = new EvaluatedMessageModel({
      messageId: message._id,
      summary: attachmentSummaries?.join("\n\n") || "",
    });
    await newEvaluatedMessage.save();
    message.evaluated = true;
    await message.save();

    return NextResponse.json(
      { summary: attachmentSummaries?.join("\n\n") },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error evaluating message:", error);
    return NextResponse.json(
      { error: "Error evaluating message" },
      { status: 500 }
    );
  }
}


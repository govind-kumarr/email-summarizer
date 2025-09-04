import axios from "axios";
import gmail_service_routes from "../constants/gmail_service_routes";

export async function getGoogleMessages(
  accessToken: string,
  userId: string,
  maxResults = 10,
  pageToken?: string
) {
  const getGoogleMessagesRoute = gmail_service_routes.LIST_MESSAGES(userId, {
    maxResults,
    pageToken,
  });
  return axios({
    url: getGoogleMessagesRoute.url,
    method: getGoogleMessagesRoute.method,
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
}

export async function getGoogleMessage(
  accessToken: string,
  userId: string,
  messageId: string
) {
  const getGoogleMessageRoute = gmail_service_routes.GET_MESSAGE(
    userId,
    messageId
  );
  return axios({
    url: getGoogleMessageRoute.url,
    method: getGoogleMessageRoute.method,
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
}

export async function getGoogleMessageAttachment(
  accessToken: string,
  userId: string,
  messageId: string,
  attachmentId: string
) {
  const getGoogleMessageAttachmentRoute = gmail_service_routes.GET_ATTACHMENT(
    userId,
    messageId,
    attachmentId
  );
  return axios({
    url: getGoogleMessageAttachmentRoute.url,
    method: getGoogleMessageAttachmentRoute.method,
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
}

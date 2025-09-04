const GMAIL_SERVICE_URL = process.env.GMAIL_SERVICE_URL;

export default {
  GET_PROFILE: (userId: string) => ({
    url: `${GMAIL_SERVICE_URL}/gmail/v1/users/${userId}/profile`,
    method: "GET",
  }),
  LIST_MESSAGES: (
    userId: string,
    options?: { maxResults?: number; pageToken?: string }
  ) => {
    const { maxResults = 10, pageToken } = options || {};
    let url = `${GMAIL_SERVICE_URL}/gmail/v1/users/${userId}/messages?maxResults=${maxResults}`;

    if (pageToken) {
      url += `&pageToken=${pageToken}`;
    }

    return {
      url,
      method: "GET",
    };
  },
  GET_MESSAGE: (userId: string, messageId: string) => ({
    url: `${GMAIL_SERVICE_URL}/gmail/v1/users/${userId}/messages/${messageId}`,
    method: "GET",
  }),
  GET_ATTACHMENT: (
    userId: string,
    messageId: string,
    attachmentId: string
  ) => ({
    url: `${GMAIL_SERVICE_URL}/gmail/v1/users/${userId}/messages/${messageId}/attachments/${attachmentId}`,
    method: "GET",
  }),
};

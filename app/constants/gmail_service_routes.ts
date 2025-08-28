const GMAIL_SERVICE_URL = process.env.GMAIL_SERVICE_URL;

export default {
  GET_PROFILE: (userId: string) => ({
    url: `${GMAIL_SERVICE_URL}/gmail/v1/users/${userId}/profile`,
    method: "GET",
  }),
  LIST_MESSAGES: (userId: string) => ({
    url: `${GMAIL_SERVICE_URL}/gmail/v1/users/${userId}/messages`,
    method: "GET",
  }),
  GET_MESSAGE: (userId: string, messageId: string) => ({
    url: `${GMAIL_SERVICE_URL}/gmail/v1/users/${userId}/messages/${messageId}`,
    method: "GET",
  }),
};

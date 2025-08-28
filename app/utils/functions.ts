import axios from "axios";
import qs from "qs";
import gmail_service_routes from "../constants/gmail_service_routes";

const client_id = process.env.GOOGLE_CLIENT_ID;
const client_secret = process.env.GOOGLE_CLIENT_SECRET;
const redirect_uri = process.env.GOOGLE_REDIRECT_URL;
const GMAIL_SERVICE_TEST_USER = process.env.GMAIL_SERVICE_TEST_USER || "";
const GOOGLE_ACCESS_TOKEN = process.env.GOOGLE_ACCESS_TOKEN;

export async function getGoogleProfile(userId: string) {
  const getProfileRoute = gmail_service_routes.GET_PROFILE(userId);
  return axios({
    url: getProfileRoute.url,
    method: getProfileRoute.method,
    headers: {
      Authorization: `Bearer ${GOOGLE_ACCESS_TOKEN}`,
    },
  });
}

export async function getGoogleMessages(userId: string) {
  const getProfileRoute = gmail_service_routes.LIST_MESSAGES(userId);
  return axios({
    url: getProfileRoute.url,
    method: getProfileRoute.method,
    headers: {
      Authorization: `Bearer ${GOOGLE_ACCESS_TOKEN}`,
    },
  });
}

export async function getGoogleMessage(userId: string, messageId: string) {
  const getProfileRoute = gmail_service_routes.GET_MESSAGE(userId, messageId);
  return axios({
    url: getProfileRoute.url,
    method: getProfileRoute.method,
    headers: {
      Authorization: `Bearer ${GOOGLE_ACCESS_TOKEN}`,
    },
  });
}

export async function getGoogleOAuthTokens({ code }: { code: string }) {
  const url = "https://oauth2.googleapis.com/token";

  const values = {
    code,
    client_id,
    client_secret,
    redirect_uri,
    grant_type: "authorization_code",
  };

  try {
    const res = await axios.post(url, qs.stringify(values), {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    });
    return res;
  } catch (error: any) {
    console.log(error);
    throw new Error(error.message);
  }
}
export function getGoogleOAuthURL() {
  const rootUrl = "https://accounts.google.com/o/oauth2/v2/auth";
  const client_id = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
  const redirect_uri = process.env.NEXT_PUBLIC_GOOGLE_REDIRECT_SECRET;

  const options: any = {
    redirect_uri,
    client_id,
    access_type: "offline",
    response_type: "code",
    prompt: "consent",
    scope: [
      "https://www.googleapis.com/auth/gmail.readonly",
      "https://www.googleapis.com/auth/userinfo.profile",
      "https://www.googleapis.com/auth/userinfo.email",
    ].join(" "),
  };

  const qs = new URLSearchParams(options);

  return `${rootUrl}?${qs.toString()}`;
}

export async function getGoogleUser({
  id_token,
  access_token,
}: {
  id_token: string;
  access_token: string;
}) {
  try {
    const res = await axios.get(
      `https://www.googleapis.com/oauth2/v1/userinfo?alt=json&access_token=${access_token}`,
      {
        headers: {
          Authorization: `Bearer ${id_token}`,
        },
      }
    );
    return res.data;
  } catch (error: any) {
    console.log(error.response.data);
    throw new Error(error.message);
  }
}

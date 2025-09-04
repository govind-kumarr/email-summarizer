import axios from "axios";
import gmail_service_routes from "../constants/gmail_service_routes";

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

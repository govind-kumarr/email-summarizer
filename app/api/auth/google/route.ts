import { getGoogleOAuthTokens, getGoogleUser } from "@/app/utils/functions";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const code = url.searchParams.get("code");
    if (!code) {
      return NextResponse.json({ error: "Missing code" }, { status: 400 });
    }
    const response = await getGoogleOAuthTokens({ code });
    if (response.status === 200) {
      // Store the access_token,id_token,refresh_token
      const { id_token, access_token, refresh_token } = response.data;
      const user = await getGoogleUser({ id_token, access_token });
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
    return NextResponse.json(
      { error: "Error validating user" },
      { status: 500 }
    );
  } catch (error) {
    console.error(error);
  }
}

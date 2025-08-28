import { getGoogleMessages } from "@/app/utils/functions";
import { NextResponse } from "next/server";

const GMAIL_SERVICE_TEST_USER = process.env.GMAIL_SERVICE_TEST_USER || "";

export async function GET(request: Request) {
  try {
    const response = await getGoogleMessages(GMAIL_SERVICE_TEST_USER);
    if (response.status == 200) {
      return NextResponse.json({ data: response?.data }, { status: 200 });
    }
    return NextResponse.json(
      { error: "error fetching messages" },
      { status: 500 }
    );
  } catch (error) {
    console.error(error);
  }
}

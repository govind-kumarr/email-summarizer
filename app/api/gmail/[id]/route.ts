import { getGoogleMessage } from "@/app/utils/functions";
import { NextResponse } from "next/server";

const GMAIL_SERVICE_TEST_USER = process.env.GMAIL_SERVICE_TEST_USER || "";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id: messageId } = params;
    if (!messageId) {
      return NextResponse.json(
        { error: "Missing message id" },
        { status: 400 }
      );
    }
    const response = await getGoogleMessage(GMAIL_SERVICE_TEST_USER, messageId);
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

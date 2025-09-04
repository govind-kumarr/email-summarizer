import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import EvaluatedMessageModel from "@/models/evalutated_message_model";
import { Types } from "mongoose";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await dbConnect();

    const message = await EvaluatedMessageModel.findOne({
      messageId: new Types.ObjectId(params.id),
    });

    if (!message) {
      return NextResponse.json({ error: "Message not found" }, { status: 404 });
    }

    return NextResponse.json(message, { status: 200 });
  } catch (error) {
    console.error("Error fetching message:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

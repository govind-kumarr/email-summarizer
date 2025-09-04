import { NextRequest, NextResponse } from "next/server";
import { scrapeLinkedInPost } from "./linkedin_post_scrapper";
import { analyzePost } from "./post_analyzer";
import { testSummary } from "@/app/prompts/auto_pilot_prompts";

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();
    const postContent = await scrapeLinkedInPost(url);
    const analysisReport = await analyzePost({
      post_content: postContent,
      summary: testSummary,
    });

    return NextResponse.json(analysisReport, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}

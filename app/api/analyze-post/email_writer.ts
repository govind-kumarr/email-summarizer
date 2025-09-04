import { ChatXAI } from "@langchain/xai";
import { StructuredOutputParser } from "langchain/output_parsers";
import { z } from "zod";
import { PostAnalysisResult } from "./post_analyzer";
import { emailWriterPrompt } from "@/app/prompts/auto_pilot_prompts";

const parser = StructuredOutputParser.fromZodSchema(
  z.object({
    subject: z.string().max(100),
    body: z.string().max(1000),
  })
);

const emailWriterModel = new ChatXAI({
  temperature: 0,
  apiKey: process.env.XAI_API_KEY,
  model: "grok-3",
}).pipe(parser);

async function prepareEmails(
  analysisReport: PostAnalysisResult,
  summary: string
) {
  try {
    const { hr_email, roles } = analysisReport;

    const promises = roles.map((role) => {
      const finalPrompt = emailWriterPrompt({
        role,
        summary,
      });
      return emailWriterModel.invoke(finalPrompt);
    });

    const emailResults = await Promise.all(promises);

    const finalApplications = emailResults.map((result, index) => ({
      hr_email,
      role: roles[index],
      subject: result.subject,
      body: result.body,
    }));

    console.log(finalApplications);
    return finalApplications;
  } catch (error) {
    console.error("Error in generating applications:", error);
    throw error;
  }
}

export { prepareEmails };

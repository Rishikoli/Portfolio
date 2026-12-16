import { NextResponse } from "next/server";
import { answerPortfolioQuestion } from "@/lib/portfolioInterview";

interface InterviewPayload {
  question?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as InterviewPayload;
    const question = (body.question ?? "").trim();

    if (!question || question.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter a question to ask the portfolio notes." },
        { status: 400 }
      );
    }

    if (question.length > 360) {
      return NextResponse.json(
        { ok: false, error: "Please keep your question under 360 characters." },
        { status: 400 }
      );
    }

    const result = answerPortfolioQuestion(question);
    return NextResponse.json({
      ok: true,
      ...result,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to read interview query right now." },
      { status: 400 }
    );
  }
}

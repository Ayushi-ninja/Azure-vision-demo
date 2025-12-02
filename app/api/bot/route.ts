import { NextResponse } from "next/server";
import { botReply } from "@/bot/logic";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    if (!message) {
      return NextResponse.json(
        { error: "No message provided" },
        { status: 400 }
      );
    }

    const reply = await botReply(message);

    return NextResponse.json({ reply });
  } catch (err: any) {
    console.error("Bot error:", err);
    return NextResponse.json(
      { error: err.message },
      { status: 500 }
    );
  }
}

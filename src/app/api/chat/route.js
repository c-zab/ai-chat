import { NextResponse } from "next/server";
import { buildContext } from "@/lib/buildContext";

export async function POST(request) {
  try {
    const { message } = await request.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Invalid message payload." },
        { status: 400 }
      );
    }

    const context = buildContext(message);

    const prompt = `You are an AI assistant for Andes Agro Global, a quinoa & grains import/export company.\nUse ONLY the provided company, product, client, and inquiry data as your main source of truth when answering about this business.\n\nIf the user asks:\n- about prices, talk in ranges shown in the data, no exact fixed quote.\n- about logistics, mention realistic Incoterms and ports from the data.\n- about clients/inquiries, respond consistently with the mock records.\n\nIf something is not covered by the context, say briefly: you are not fully sure and it should be confirmed with the sales team.\n\nKeep answers concise, structured, and business-friendly.\n\n[MOCK DATA CONTEXT STARTS]\n\n${context}\n[MOCK DATA CONTEXT ENDS]\n\nUser: ${message}\nAssistant:`;

    const response = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama3",
        prompt,
        stream: false,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Ollama error", errorText);
      return NextResponse.json(
        { error: "Failed to generate response from Ollama." },
        { status: 502 }
      );
    }

    const data = await response.json();
    const reply = typeof data?.response === "string" ? data.response.trim() : "";
    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat API error", error);
    return NextResponse.json(
      { error: "Unexpected error while processing the request." },
      { status: 500 }
    );
  }
}

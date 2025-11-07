"use client";

import { useState } from "react";

export default function ChatPanel() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi, I am your Andes Agro AI assistant. Ask me about products, clients, inquiries, or logistics.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    const nextMessages = [...messages, { role: "user", content: userMessage }];
    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage }),
      });

      if (!response.ok) {
        throw new Error("Failed to reach AI assistant.");
      }

      const data = await response.json();
      setMessages([
        ...nextMessages,
        {
          role: "assistant",
          content: data.reply || "I was unable to generate a response.",
        },
      ]);
    } catch (error) {
      setMessages([
        ...nextMessages,
        {
          role: "assistant",
          content:
            error.message ||
            "Something went wrong reaching the assistant. Please try again soon.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 px-6 py-4 flex-shrink-0">
        <h2 className="text-lg font-semibold text-slate-900">AI Assistant</h2>
        <p className="text-sm text-slate-500">
          Grounded answers based on Andes Agro Global data.
        </p>
      </div>
      <div className="flex-1 min-h-0 overflow-y-auto space-y-4 px-6 py-4 overscroll-contain">
        {messages.map((message, index) => (
          <div
            key={`${message.role}-${index}`}
            className={`flex ${
              message.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[75%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6 shadow-sm ${
                message.role === "user"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-900"
              }`}
            >
              {message.content}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="max-w-[75%] rounded-2xl bg-slate-100 px-4 py-3 text-sm text-slate-500 shadow-sm">
              Thinking…
            </div>
          </div>
        )}
      </div>
      <form onSubmit={handleSubmit} className="border-t border-slate-200 p-4 flex-shrink-0">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask about pricing, logistics, clients, or inquiries"
            className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm shadow-sm focus:border-slate-500 focus:outline-none"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {isLoading ? "Sending…" : "Send"}
          </button>
        </div>
      </form>
    </div>
  );
}

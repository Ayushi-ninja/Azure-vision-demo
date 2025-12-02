"use client";

import { useState } from "react";

export default function BotDemo() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ sender: string; text: string }[]>(
    []
  );
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    const res = await fetch("/api/bot", {
      method: "POST",
      body: JSON.stringify({ message: input }),
      headers: { "Content-Type": "application/json" },
    });

    const data = await res.json();
    setLoading(false);

    if (data.reply) {
      setMessages((prev) => [...prev, { sender: "bot", text: data.reply }]);
    }

    setInput("");
  }

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Clario AI Bot</h1>

      <div className="border p-4 h-96 overflow-y-auto bg-gray-50 rounded mb-4">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`p-2 my-2 rounded ${
              m.sender === "user"
                ? "bg-blue-500 text-white self-end"
                : "bg-gray-300 text-black"
            }`}
          >
            <strong>{m.sender === "user" ? "You" : "Clario"}: </strong>
            {m.text}
          </div>
        ))}
        {loading && <p>Bot is typing...</p>}
      </div>

      <div className="flex gap-2">
        <input
          className="border p-2 flex-grow"
          placeholder="Ask something..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          onClick={sendMessage}
          className="px-4 py-2 bg-blue-600 text-white rounded"
          disabled={loading}
        >
          Send
        </button>
      </div>
    </div>
  );
}

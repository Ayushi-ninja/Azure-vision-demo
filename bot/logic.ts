import axios from "axios";

export async function botReply(message: string) {
  const endpoint = process.env.AZURE_OPENAI_ENDPOINT!;
  const key = process.env.AZURE_OPENAI_API_KEY!;

  const url = `${endpoint}openai/deployments/gpt-4o-mini/chat/completions?api-version=2024-02-01-preview`;

  const response = await axios.post(
    url,
    {
      messages: [
        {
          role: "system",
          content:
            "You are Clario, an AI Career Guidance Bot. You help students choose careers, learn skills, prepare for interviews, and grow professionally. Always give structured, helpful answers.",
        },
        {
          role: "user",
          content: message,
        },
      ],
      max_tokens: 300,
    },
    {
      headers: {
        "Content-Type": "application/json",
        "api-key": key,
      },
    }
  );

  return response.data.choices[0].message.content;
}

import axios from "axios";

export async function generateEmbedding(text: string) {
  const endpoint = process.env.AZURE_OPENAI_ENDPOINT!;
  const apiKey = process.env.AZURE_OPENAI_API_KEY!;
  const deployment = process.env.AZURE_OPENAI_EMBED_MODEL!;

  const url = `${endpoint}openai/deployments/${deployment}/embeddings?api-version=2023-12-01-preview`;

  const response = await axios.post(
    url,
    {
      input: text,
    },
    {
      headers: {
        "Content-Type": "application/json",
        "api-key": apiKey,
      },
    }
  );

  return response.data.data[0].embedding;
}

import { NextResponse } from "next/server";
import { SearchClient, AzureKeyCredential } from "@azure/search-documents";
import { generateEmbedding } from "@/lib/azureEmbedding";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const { query, top = 5 } = await req.json();

    if (!query) {
      return NextResponse.json(
        { error: "Missing query text" },
        { status: 400 }
      );
    }

    const endpoint = process.env.AZURE_SEARCH_ENDPOINT!;
    const index = process.env.AZURE_SEARCH_INDEX!;
    const key = process.env.AZURE_SEARCH_KEY!;

    const client = new SearchClient(endpoint, index, new AzureKeyCredential(key));

    // Generate vector embedding for the query
    const queryEmbedding = await generateEmbedding(query);

    // Hybrid Search (Vector + Semantic + Keyword)
    const results = await client.search(query, {
      top,
      vectorSearchOptions: {
        queries: [
          {
            kind: "vector",
            fields: ["vector"],
            kNearestNeighborsCount: top,
            vector: queryEmbedding,
          },
        ],
      },
      semanticSearchOptions: {
        queryCaption: "extractive",
        queryAnswer: "extractive",
      },
    });

    const output: any[] = [];

    for await (const result of results.results) {
      output.push({
        id: result.document.id,
        title: result.document.title,
        category: result.document.category,
        description: result.document.description,
        content: result.document.content,
        score: result.score,
      });
    }

    return NextResponse.json({
      results: output,
    });
  } catch (error: any) {
    console.error("Search API Error:", error);
    return NextResponse.json(
      { error: "Search API failed", details: error.message },
      { status: 500 }
    );
  }
}

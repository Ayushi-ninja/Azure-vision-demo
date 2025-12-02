import "dotenv/config";
import { SearchClient, AzureKeyCredential } from "@azure/search-documents";
import { generateEmbedding } from "../lib/azureEmbedding";
import sampleData from "./sampleData.json";

async function uploadData() {
  try {
    const endpoint = process.env.AZURE_SEARCH_ENDPOINT!;
    const index = process.env.AZURE_SEARCH_INDEX!;
    const key = process.env.AZURE_SEARCH_KEY!;

    const client = new SearchClient(endpoint, index, new AzureKeyCredential(key));

    console.log("Generating embeddings for documents...");

    const docs = [];

    for (const item of sampleData) {
      const vector = await generateEmbedding(
        `${item.title}. ${item.description}. ${item.content}`
      );

      docs.push({
        ...item,
        vector,
      });
    }

    console.log("Uploading documents to Azure Search...");

    const result = await client.uploadDocuments(docs);
    console.log("Upload complete:", result);
  } catch (error) {
    console.error("Error uploading data:", error);
  }
}

uploadData();

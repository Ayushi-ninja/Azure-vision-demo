import { NextResponse } from "next/server";
import { AzureKeyCredential } from "@azure/core-auth";
import createClient from "@azure-rest/ai-vision-image-analysis";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    // Convert file to buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const endpoint = process.env.AZURE_VISION_ENDPOINT!;
    const key = process.env.AZURE_VISION_KEY!;

    const client = createClient(endpoint, new AzureKeyCredential(key));

    const result = await client.path("/imageanalysis:analyze").post({
      body: buffer,
      headers: {
        "Content-Type": file.type || "application/octet-stream",
      },
      queryParameters: {
        features: ["Read"], // OCR text extraction
      },
    });

    if (result.status !== "200") {
      console.log(result);
      return NextResponse.json(
        { error: "Azure OCR error", details: result },
        { status: 500 }
      );
    }

    const text = result.body.readResult?.content ?? "";

    // QUICK SKILL EXTRACTION DEMO
    const detectedSkills = extractSkills(text);

    return NextResponse.json({
      text,
      detectedSkills,
    });
  } catch (error) {
    console.error("OCR API Error:", error);
    return NextResponse.json(
      { error: "Server Error", details: (error as any).message },
      { status: 500 }
    );
  }
}

// SIMPLE SKILL EXTRACTION
function extractSkills(text: string) {
  const skillsList = [
    "python",
    "java",
    "c++",
    "sql",
    "html",
    "css",
    "javascript",
    "react",
    "node",
    "aws",
    "azure",
    "excel",
  ];

  const detected = skillsList.filter((skill) =>
    text.toLowerCase().includes(skill)
  );

  return detected;
}

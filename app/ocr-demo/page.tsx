"use client";

import { useState } from "react";

export default function OCRDemoPage() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  async function handleUpload() {
    if (!file) return;

    setLoading(true);
    setResult(null);

    const form = new FormData();
    form.append("file", file);

    const res = await fetch("/api/ocr", {
      method: "POST",
      body: form,
    });

    const data = await res.json();
    setLoading(false);
    setResult(data);
  }

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Azure OCR Demo</h1>

      <input
        type="file"
        accept="image/*,application/pdf"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
        className="border p-2 w-full mb-4"
      />

      <button
        onClick={handleUpload}
        disabled={loading}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        {loading ? "Uploading..." : "Extract Text"}
      </button>

      {result && (
        <div className="mt-6">
          <h2 className="text-xl font-semibold">Extracted Text:</h2>
          <pre className="whitespace-pre-wrap bg-gray-100 p-4 mt-2">
            {result.text || "No text detected"}
          </pre>

          <h2 className="text-xl font-semibold mt-4">Detected Skills:</h2>
          <div className="bg-gray-100 p-4 mt-2">
            {result.detectedSkills?.length
              ? result.detectedSkills.join(", ")
              : "No skills detected"}
          </div>
        </div>
      )}
    </div>
  );
}

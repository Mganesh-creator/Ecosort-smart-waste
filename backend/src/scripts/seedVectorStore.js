/**
 * Seed Vector Store
 * -------------------------------------------------
 * Run with: npm run seed:vectorstore
 *
 * Reads all .txt and .pdf files from src/data/knowledge_docs/,
 * chunks them, embeds them, and persists a vector index (via
 * MemoryVectorStore) that the chatbot's RAG service queries at runtime.
 *
 * Also auto-generates a knowledge doc from disposalGuide.json so
 * the chatbot can answer category-specific disposal questions.
 */

// Fix for a common Windows/some-ISP issue: Node prefers IPv6 by default
// since Node 18, which causes "ENOTFOUND" on fetch() calls to domains
// like api-inference.huggingface.co even when the network is fine,
// because the IPv6 route silently fails while IPv4 would have worked.
require("dns").setDefaultResultOrder("ipv4first");

require("dotenv").config();
const fs = require("fs");
const path = require("path");
const { Document } = require("langchain/document");
const { RecursiveCharacterTextSplitter } = require("langchain/text_splitter");
const { buildVectorStore } = require("../services/ragService");
const disposalGuide = require("../data/disposalGuide.json");

const DOCS_DIR = path.resolve(__dirname, "../data/knowledge_docs");

async function loadTextFiles() {
  const documents = [];

  if (fs.existsSync(DOCS_DIR)) {
    const files = fs.readdirSync(DOCS_DIR).filter((f) => f.endsWith(".txt"));
    for (const file of files) {
      const content = fs.readFileSync(path.join(DOCS_DIR, file), "utf-8");
      documents.push(
        new Document({
          pageContent: content,
          metadata: { title: file, source: "knowledge_docs" },
        })
      );
    }
  }

  // Convert disposalGuide.json into RAG-friendly documents too,
  // so the chatbot can ground category-specific answers.
  for (const [category, info] of Object.entries(disposalGuide)) {
    const text = `Waste Category: ${category}
Disposal Instructions: ${info.disposalInstructions}
Recycling Suggestions: ${info.recyclingSuggestions.join(" ")}
Environmental Impact: ${info.environmentalImpact}`;

    documents.push(
      new Document({
        pageContent: text,
        metadata: { title: `Disposal Guide - ${category}`, source: "disposalGuide.json" },
      })
    );
  }

  return documents;
}

async function main() {
  console.log("📚 Loading knowledge documents...");
  const rawDocs = await loadTextFiles();

  if (rawDocs.length === 0) {
    console.warn(
      "⚠️  No documents found in src/data/knowledge_docs/. Add .txt files there (e.g. recycling-guidelines.txt, ewaste-policy.txt) and re-run."
    );
  }

  console.log(`✂️  Splitting ${rawDocs.length} document(s) into chunks...`);
  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 500,
    chunkOverlap: 50,
  });
  const chunks = await splitter.splitDocuments(rawDocs);

  console.log(`🧠 Embedding ${chunks.length} chunks and building vector store...`);
  await buildVectorStore(chunks);

  console.log("✅ Vector store built and saved successfully.");
  process.exit(0);
}

main().catch((err) => {
  console.error("❌ Failed to seed vector store:", err);
  process.exit(1);
});

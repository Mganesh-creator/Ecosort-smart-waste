const path = require("path");
const fs = require("fs");
const { HuggingFaceInferenceEmbeddings } = require("@langchain/community/embeddings/hf");
const { MemoryVectorStore } = require("langchain/vectorstores/memory");
const { RetrievalQAChain } = require("langchain/chains");
const { getLLM } = require("../config/llmConfig");

/**
 * RAG Service
 * -------------------------------------------------
 * Uses LangChain's MemoryVectorStore — a pure-JavaScript, in-memory vector
 * store with no native dependencies (no node-gyp, no Visual Studio Build
 * Tools / Xcode required). We persist its vectors to a JSON file ourselves
 * so the chatbot's knowledge base survives a server restart without
 * re-calling the embedding API every time.
 *
 * Trade-off: everything loads into memory at once, which is fine for a
 * knowledge base of this size (a handful of documents / a few hundred
 * chunks). For a much larger corpus, swap this for a real vector DB
 * (Pinecone, Chroma server, pgvector, etc.) — only this file would change.
 */

const VECTOR_STORE_PATH = path.resolve(
  process.env.VECTOR_STORE_PATH || "./src/data/vector_store",
  "store.json"
);

let vectorStoreInstance = null;

function getEmbeddings() {
  const model = process.env.HF_EMBEDDING_MODEL || "sentence-transformers/all-MiniLM-L6-v2";
  return new HuggingFaceInferenceEmbeddings({
    apiKey: process.env.HF_API_TOKEN,
    model: model,
    endpointUrl: `https://router.huggingface.co/hf-inference/models/${model}/pipeline/feature-extraction`,
  });
}

/**
 * Load the persisted vector store from disk (call once at server start
 * or lazily on first chat request). Reconstructs MemoryVectorStore from
 * our own JSON snapshot — no embedding API calls needed at load time.
 */
async function loadVectorStore() {
  if (vectorStoreInstance) return vectorStoreInstance;

  if (!fs.existsSync(VECTOR_STORE_PATH)) {
    throw new Error(
      `Vector store not found at ${VECTOR_STORE_PATH}. Run "npm run seed:vectorstore" first.`
    );
  }

  const raw = fs.readFileSync(VECTOR_STORE_PATH, "utf-8");
  const memoryVectors = JSON.parse(raw);

  const store = new MemoryVectorStore(getEmbeddings());
  store.memoryVectors = memoryVectors;

  vectorStoreInstance = store;
  return store;
}

/**
 * Build (or rebuild) the vector store from LangChain Document objects.
 * Used by scripts/seedVectorStore.js during ingestion. Embeds every
 * document (the only step that calls the Hugging Face API) and writes
 * the resulting vectors to disk as JSON.
 */
async function buildVectorStore(documents) {
  const store = new MemoryVectorStore(getEmbeddings());
  await store.addDocuments(documents);

  fs.mkdirSync(path.dirname(VECTOR_STORE_PATH), { recursive: true });
  fs.writeFileSync(VECTOR_STORE_PATH, JSON.stringify(store.memoryVectors), "utf-8");

  vectorStoreInstance = store;
  return store;
}

/**
 * Answer a user's sustainability question using RAG:
 * retrieve relevant chunks -> feed into LLM -> return answer + sources.
 */
async function answerWithRAG(question) {
  const store = await loadVectorStore();
  const retriever = store.asRetriever({ k: 4 });

  const llm = getLLM();
  const chain = RetrievalQAChain.fromLLM(llm, retriever, { returnSourceDocuments: true });

  const result = await chain.call({ query: question });

  const sources = (result.sourceDocuments || []).map((doc) => ({
    title: doc.metadata?.title || doc.metadata?.source || "Knowledge Base",
    snippet: doc.pageContent.slice(0, 160) + "...",
  }));

  // De-duplicate sources by title
  const uniqueSources = Array.from(new Map(sources.map((s) => [s.title, s])).values());

  return {
    answer: result.text,
    sources: uniqueSources,
  };
}

module.exports = { loadVectorStore, buildVectorStore, answerWithRAG, getEmbeddings };

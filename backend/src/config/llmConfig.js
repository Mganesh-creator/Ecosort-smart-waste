/**
 * LLM Provider Abstraction
 * -------------------------------------------------
 * Lets you swap between a free Hugging Face hosted LLM and
 * IBM watsonx.ai (Granite) by changing LLM_PROVIDER in .env
 * No other code in the app needs to change.
 */
const { ChatOpenAI } = require("@langchain/openai");

function getLLM() {
  const provider = process.env.LLM_PROVIDER || "huggingface";

  if (provider === "watsonx") {
    // Placeholder for IBM watsonx.ai Granite integration.
    // Requires: npm install @langchain/community (watsonx module) or direct REST call.
    // Documented in docs/deployment-guide.md -> "Switching to IBM Granite"
    throw new Error(
      "watsonx provider selected but not yet configured. See docs/deployment-guide.md."
    );
  }

  // Default: Hugging Face serverless chat completion model via OpenAI-compatible router
  return new ChatOpenAI({
    openAIApiKey: process.env.HF_API_TOKEN,
    configuration: {
      baseURL: "https://router.huggingface.co/v1"
    },
    modelName: process.env.HF_LLM_MODEL || "Qwen/Qwen2.5-Coder-32B-Instruct",
    temperature: 0.3,
    maxTokens: 512,
  });
}

module.exports = { getLLM };

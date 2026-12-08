// 06 — Anthropic-compatible Messages API
//
// ablitmodels also speaks the Anthropic Messages format, so the official
// `@anthropic-ai/sdk` works too — point its baseURL at ablitmodels and use your
// same sk-… key. Handy if your code is already written against Claude's SDK.
// Run it with:  npm run anthropic
import "dotenv/config";
import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({
  apiKey: process.env.ABLITMODELS_API_KEY,
  // The Anthropic SDK appends /v1/messages to this base.
  baseURL: process.env.ABLITMODELS_ANTHROPIC_BASE_URL || "https://ablitmodels.com",
});

const message = await anthropic.messages.create({
  model: "claude-opus-5-5",
  max_tokens: 256,
  messages: [{ role: "user", content: "In one sentence: what makes the Messages API different from chat completions?" }],
});

// Anthropic replies as an array of content blocks.
for (const block of message.content) {
  if (block.type === "text") console.log(block.text);
}

console.log(`\n[${message.model}] ${message.usage.input_tokens} in + ${message.usage.output_tokens} out tokens`);

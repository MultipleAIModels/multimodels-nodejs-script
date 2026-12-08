// Shared OpenAI-SDK client, pointed at the ablitmodels gateway.
//
// ablitmodels is OpenAI-compatible: you use the official `openai` package exactly
// as you normally would, and only change the `baseURL` and the API key. Every model
// — GPT, Claude, Gemini, Grok, DeepSeek, GLM, Kimi — is reached the same way.
import "dotenv/config";
import OpenAI from "openai";

const apiKey = process.env.ABLITMODELS_API_KEY;

if (!apiKey || apiKey === "sk-your-key-here") {
  console.error(
    "\n  Missing API key.\n" +
      "  1. Copy .env.example to .env\n" +
      "  2. Put your ablitmodels key (sk-…) in ABLITMODELS_API_KEY\n" +
      "  Get a key at https://ablitmodels.com\n",
  );
  process.exit(1);
}

/** An OpenAI client that talks to ablitmodels instead of api.openai.com. */
export const client = new OpenAI({
  apiKey,
  baseURL: process.env.ABLITMODELS_BASE_URL || "https://ablitmodels.com/v1",
});

/** Default model for the examples; override with ABLITMODELS_MODEL in your .env. */
export const DEFAULT_MODEL = process.env.ABLITMODELS_MODEL || "gpt-6-astra";

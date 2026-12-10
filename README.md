# MultiModels-nodejs

Runnable **Node.js** examples for the [ablitmodels](https://ablitmodels.com) API,
built on the official [`openai`](https://www.npmjs.com/package/openai) and
[`@anthropic-ai/sdk`](https://www.npmjs.com/package/@anthropic-ai/sdk) packages.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/Node-%E2%89%A518-5fa04e.svg)](https://nodejs.org)

> **New to ablitmodels?** Start at the [overview](https://github.com/AblitModels) —
> one API key for GPT, Claude, Gemini, Grok, DeepSeek, GLM and Kimi, including
> [uncensored models](https://ablitmodels.com/docs). Prefer Python? See
> **[ablitmodels-python](https://github.com/AblitModels/ablitmodels-python)**.

ablitmodels is OpenAI-compatible, so you reuse the `openai` package and change
only two things — the base URL and the key:

```js
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.ABLITMODELS_API_KEY, // your sk-… key
  baseURL: "https://ablitmodels.com/v1",   // ← the only real change
});

const res = await client.chat.completions.create({
  model: "gpt-6-astra",
  messages: [{ role: "user", content: "Hello!" }],
});
console.log(res.choices[0].message.content);
```

## Setup

Requires [Node.js](https://nodejs.org) 18+ (uses ES modules and top-level `await`)
and an ablitmodels API key from [ablitmodels.com](https://ablitmodels.com).

```bash
npm install
cp .env.example .env     # then edit .env: ABLITMODELS_API_KEY=sk-...
```

## Examples

```bash
npm run chat          # basic chat completion + token usage
npm run stream        # stream the reply token by token
npm run models        # list every available model
npm run conversation  # multi-turn chat that keeps context
npm run tools         # tool / function calling
npm run anthropic     # Anthropic Messages API via @anthropic-ai/sdk
```

Each script is one short, commented file in [`examples/`](examples/). The shared
client lives in [`lib/client.mjs`](lib/client.mjs); `curl` equivalents are in
[`curl/`](curl/).

## Using it in your own project

The examples are plain ESM (`.mjs`), so the same client drops straight into any
Node service — Express, Fastify, a Next.js route handler, a CLI, or a worker:

```js
// lib/ai.js
import OpenAI from "openai";
export const ai = new OpenAI({
  apiKey: process.env.ABLITMODELS_API_KEY,
  baseURL: "https://ablitmodels.com/v1",
});
```

Switch model by changing the `model` string — run `npm run models` for the full
list, or try `claude-opus-5-5`, `gemini-4-carbon`, or `glm-5.3-flash-uncensored`.

## Two API formats

- **OpenAI** — base URL `https://ablitmodels.com/v1`, `Authorization: Bearer sk-…`.
- **Anthropic** — base URL `https://ablitmodels.com`, `x-api-key` + `anthropic-version`.

Any model id works with either. Full reference: [ablitmodels.com/docs](https://ablitmodels.com/docs).

## Uncensored models

ablitmodels also serves **abliterated** models: strong open models (GLM 5.3,
DeepSeek V4.1) with the built-in refusal behaviour removed from the weights, so
they answer requests standard models turn down — useful for fiction, role-play,
and security research / red-teaming. Same capability, same long context, same key
and API; you only change the model string.

| Model | Model id |
| --- | --- |
| GLM 5.3 Flash Uncensored | `glm-5.3-flash-uncensored` |
| GLM 5.3 Uncensored | `glm-5.3-uncensored` |
| GLM 5.3 Abliterated | `glm-5.3-abliterated` |
| DeepSeek V4.1 Flash Abliterated | `deepseek-v4.1-flash-1017-abliterated` |

```js
const res = await client.chat.completions.create({
  model: "glm-5.3-flash-uncensored",
  messages: [{ role: "user", content: "…" }],
});
```

Run `npm run models` for the full, current list.

## Low, transparent pricing

Pay only for the tokens you use — no subscription, no minimums — and failed
requests are never charged. Cached input is billed at a large discount, and new
keys start with free trial credit.

Representative rates, in **USD per 1M tokens**:

| Model | Input | Output | Cached input |
| --- | --- | --- | --- |
| GLM 5.3 Flash Uncensored | $0.05 | $0.05 | $0.005 |
| DeepSeek V4.1 Flash Abliterated | $0.30 | $0.30 | $0.10 |
| Gemini 4 Argon | $0.60 | $0.60 | $0.10 |
| GPT-6 Astra | $1.30 | $1.30 | $0.12 |
| Claude Opus 5.5 | $1.40 | $1.40 | $0.14 |

See the full, current price list at [ablitmodels.com/pricing](https://ablitmodels.com/pricing).

## Use it in VS Code

ablitmodels works with coding extensions that let you bring your own API:

1. Install **Cline**, **Continue**, or **Roo Code** from the Extensions view.
2. Choose the **Anthropic** provider for Claude models, or **OpenAI Compatible**
   for any model.
3. Enter these values, then start a task:

   | Provider | Base URL | API key | Model |
   | --- | --- | --- | --- |
   | **Anthropic** | `https://ablitmodels.com` | `sk-…` | `claude-opus-5-5` |
   | **OpenAI Compatible** | `https://ablitmodels.com/v1` | `sk-…` | `gpt-6.1-sol` |

The same key also works with Claude Code, Codex, and OpenCode — see the
[docs](https://ablitmodels.com/docs).

## Notes

- Keep your key secret — `.env` is git-ignored; never commit a real `sk-…` key.
- Failed requests are not charged.

## License

[MIT](LICENSE)

# AblitModels – Unified AI API for Multiple LLM Models

AblitModels is a unified AI API platform that gives developers access to multiple AI models through one API.

## Keywords
uncensored ai
uncensored ai chatbot	11,000	44
uncensored ai generator	9,900	44
uncensored ai chat	6,600	67
free uncensored ai
uncensored ai tool
uncensored ai text generator
best uncensored ai

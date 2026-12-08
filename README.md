# ablitmodels — Node.js examples

> Every top AI model — plus uncensored ones — behind **one API key** and **one
> OpenAI- and Anthropic-compatible endpoint**.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/Node-%E2%89%A518-5fa04e.svg)](https://nodejs.org)
[![API](https://img.shields.io/badge/API-OpenAI%20%2B%20Anthropic%20compatible-10a37f.svg)](https://ablitmodels.com/docs)

A small, runnable set of Node.js examples for the [ablitmodels](https://ablitmodels.com)
API. If you already use the OpenAI or Anthropic SDK, you change two things — the
**base URL** and the **key** — and keep the rest of your code.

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

---

## Why ablitmodels

- **One key, every provider.** GPT, Claude, Gemini, Grok, DeepSeek, GLM and Kimi
  through a single account — switch model by changing one string.
- **Drop-in compatible.** Works with the official OpenAI and Anthropic SDKs, and
  with any tool that accepts a custom base URL.
- **Uncensored & abliterated models.** Open models with the built-in refusal
  behaviour removed — see [Uncensored models](#uncensored-models).
- **Pay per token.** No subscription; new keys include free trial credit. Failed
  requests are never charged.
- **Streaming, tool calling, long context.** The full feature set you already
  build against.

---

## Quickstart

Requires [Node.js](https://nodejs.org) 18+ and an ablitmodels API key.

```bash
# 1. Install dependencies
npm install

# 2. Add your key
cp .env.example .env
#    then edit .env:  ABLITMODELS_API_KEY=sk-...
```

Get a key at **[ablitmodels.com](https://ablitmodels.com)**.

### Run the examples

| Command | What it demonstrates |
| --- | --- |
| `npm run chat` | A basic chat completion, with token-usage output |
| `npm run stream` | Streaming the reply token by token |
| `npm run models` | Listing every available model |
| `npm run conversation` | A multi-turn chat that keeps context |
| `npm run tools` | Tool / function calling |
| `npm run anthropic` | The Anthropic Messages API via `@anthropic-ai/sdk` |

Each lives in [`examples/`](examples/) and is short and commented — read the file,
then adapt it.

---

## The two API formats

ablitmodels exposes both formats on the same domain, so you can use whichever SDK
or model you prefer. Any model id works with either format.

| Format | Base URL | Auth | Endpoints |
| --- | --- | --- | --- |
| **OpenAI-compatible** | `https://ablitmodels.com/v1` | `Authorization: Bearer sk-…` | `/chat/completions`, `/responses`, `/models` |
| **Anthropic-compatible** | `https://ablitmodels.com` | `x-api-key: sk-…` + `anthropic-version` | `/v1/messages` |

> OpenAI SDKs expect the base URL to end in `/v1`. Anthropic SDKs add
> `/v1/messages` themselves, so their base URL has **no** `/v1`.

---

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

---

## Use it in your editor

Because ablitmodels is OpenAI- and Anthropic-compatible, it works with coding
tools that let you bring your own API.

### VS Code

1. Install **Cline**, **Continue**, or **Roo Code** from the Extensions view.
2. In the extension's settings, choose the **Anthropic** provider for Claude
   models, or **OpenAI Compatible** for any model.
3. Enter these values, then start a task:

   **Anthropic provider**

   | Setting | Value |
   | --- | --- |
   | Base URL | `https://ablitmodels.com` |
   | API key | `sk-…` (your key) |
   | Model | `claude-opus-5-5` |

   **OpenAI Compatible provider**

   | Setting | Value |
   | --- | --- |
   | Base URL | `https://ablitmodels.com/v1` |
   | API key | `sk-…` (your key) |
   | Model | `gpt-6.1-sol` |

### Other tools

The same base URL and key work with **Claude Code**, **Codex**, and **OpenCode**.
Setup for each is in the docs: **[ablitmodels.com/docs](https://ablitmodels.com/docs)**.

---

## Choosing a model

Pass any `id` from `npm run models` as the `model`. A few to start with:

| Provider | Example model id |
| --- | --- |
| OpenAI | `gpt-6-astra`, `gpt-6.1-sol` |
| Anthropic | `claude-opus-5-5` |
| Google | `gemini-4-carbon` |
| xAI | `grok-4.7` |
| DeepSeek | `deepseek-v4.1-flash` |
| Uncensored | `glm-5.3-flash-uncensored` |

Set a default for every example with `ABLITMODELS_MODEL` in your `.env`.

---

## Raw HTTP (no SDK)

Prefer `curl`? The same requests are in [`curl/`](curl/):

```bash
export ABLITMODELS_API_KEY=sk-your-key
./curl/chat.sh
./curl/streaming.sh
./curl/models.sh
./curl/anthropic-messages.sh
```

---

## Project structure

```
.
├── examples/            # Node.js examples (OpenAI & Anthropic SDKs)
├── curl/                # the same requests as raw HTTP
├── lib/client.mjs       # shared, pre-configured OpenAI client
├── .env.example         # copy to .env and add your key
└── package.json
```

---

## Notes

- **Keep your key secret.** `.env` is git-ignored — never commit a real `sk-…` key.
- Failed requests are not charged.
- Full documentation: **[ablitmodels.com/docs](https://ablitmodels.com/docs)**

## License

[MIT](LICENSE)

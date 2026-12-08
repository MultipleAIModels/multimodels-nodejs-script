# ablitmodels — Node.js examples

Copy-paste examples for the [ablitmodels](https://ablitmodels.com) API: every top AI
model — GPT, Claude, Gemini, Grok, DeepSeek, GLM, Kimi — behind **one API key** and
**one OpenAI- and Anthropic-compatible endpoint**.

If you already use the OpenAI or Anthropic SDK, you change two things — the base URL
and the key — and keep the rest of your code.

```js
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.ABLITMODELS_API_KEY,   // your sk-… key
  baseURL: "https://ablitmodels.com/v1",      // <- the only real change
});

const res = await client.chat.completions.create({
  model: "gpt-6-astra",
  messages: [{ role: "user", content: "Hello!" }],
});
console.log(res.choices[0].message.content);
```

## Setup

You need [Node.js](https://nodejs.org) 18 or newer and an ablitmodels API key.

```bash
# 1. Install dependencies
npm install

# 2. Add your key
cp .env.example .env
#    then edit .env and set ABLITMODELS_API_KEY=sk-...
```

Get a key at **[ablitmodels.com](https://ablitmodels.com)** — new keys come with free
trial credit, and after that you pay per token with no subscription.

## Run the examples

| Command | What it shows |
| --- | --- |
| `npm run chat` | A basic chat completion + token usage |
| `npm run stream` | Streaming the reply token by token |
| `npm run models` | Listing every available model |
| `npm run conversation` | Multi-turn chat that keeps context |
| `npm run tools` | Tool / function calling |
| `npm run anthropic` | The Anthropic Messages API via `@anthropic-ai/sdk` |

Each lives in [`examples/`](examples/) and is short and commented — read the file,
then adapt it.

## Raw HTTP (no SDK)

Prefer `curl`? The same requests are in [`curl/`](curl/):

```bash
export ABLITMODELS_API_KEY=sk-your-key
./curl/chat.sh
./curl/streaming.sh
./curl/models.sh
./curl/anthropic-messages.sh
```

## The two APIs

ablitmodels exposes both formats on the same domain, so you can use whichever SDK or
model you like:

- **OpenAI-compatible** — base URL `https://ablitmodels.com/v1`, auth with
  `Authorization: Bearer sk-…`. Endpoints: `/chat/completions`, `/responses`,
  `/models`.
- **Anthropic-compatible** — base URL `https://ablitmodels.com`, auth with
  `x-api-key: sk-…` and an `anthropic-version` header. Endpoint: `/v1/messages`.

Any model id works with either format — pick one from `npm run models`.

## Choosing a model

Pass any `id` from `npm run models` as the `model`. A few to start with:

| Provider | Example model id |
| --- | --- |
| OpenAI | `gpt-6-astra` |
| Anthropic | `claude-opus-5-5` |
| Google | `gemini-4-carbon` |
| xAI | `grok-4.7` |
| DeepSeek | `deepseek-v4.1-flash` |

Set a default for every example with `ABLITMODELS_MODEL` in your `.env`.

## Notes

- **Keep your key secret.** `.env` is git-ignored; never commit a real `sk-…` key.
- Failed requests are not charged.
- Full docs: **[ablitmodels.com/docs](https://ablitmodels.com/docs)**

## License

MIT — see [LICENSE](LICENSE).

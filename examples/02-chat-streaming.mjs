// 02 — Streaming chat completion
//
// Set `stream: true` and the reply arrives token by token, so you can print it
// as it is generated instead of waiting for the whole answer.
// Run it with:  npm run stream
import { client, DEFAULT_MODEL } from "../lib/client.mjs";

const stream = await client.chat.completions.create({
  model: DEFAULT_MODEL,
  stream: true,
  messages: [
    { role: "user", content: "Write a haiku about fast APIs." },
  ],
});

for await (const chunk of stream) {
  const delta = chunk.choices[0]?.delta?.content;
  if (delta) process.stdout.write(delta);
}
process.stdout.write("\n");

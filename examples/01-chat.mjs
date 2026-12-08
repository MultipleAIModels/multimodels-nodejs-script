// 01 — Basic chat completion
//
// The simplest possible request: send a message, print the reply.
// Run it with:  npm run chat
import { client, DEFAULT_MODEL } from "../lib/client.mjs";

const completion = await client.chat.completions.create({
  model: DEFAULT_MODEL,
  messages: [
    { role: "system", content: "You are a concise, helpful assistant." },
    { role: "user", content: "In one sentence, what is an API gateway?" },
  ],
});

console.log(completion.choices[0].message.content);

// Token usage comes back on every response, so you can track spend.
const u = completion.usage;
if (u) {
  console.log(`\n[${DEFAULT_MODEL}] ${u.prompt_tokens} in + ${u.completion_tokens} out = ${u.total_tokens} tokens`);
}

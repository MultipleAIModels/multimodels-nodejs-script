// 04 — Multi-turn conversation
//
// The API is stateless: to keep context, you send the whole message history back
// each turn. Here we build up a short conversation and append the model's replies.
// Run it with:  npm run conversation
import { client, DEFAULT_MODEL } from "../lib/client.mjs";

const messages = [
  { role: "system", content: "You are a travel guide. Keep answers to two sentences." },
];

async function ask(question) {
  messages.push({ role: "user", content: question });
  const res = await client.chat.completions.create({ model: DEFAULT_MODEL, messages });
  const reply = res.choices[0].message;
  messages.push(reply); // remember the reply for the next turn
  console.log(`\n> ${question}\n${reply.content}`);
}

await ask("I have one day in Lisbon. Where should I start?");
await ask("How do I get there from the airport?"); // "there" only works if context is kept
await ask("What should I eat near there?");

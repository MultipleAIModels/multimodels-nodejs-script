// 05 — Tool calling (function calling)
//
// You describe functions the model may call; when it decides to use one, you run
// it and send the result back. This is the standard OpenAI tool-calling flow and
// works unchanged through ablitmodels.
// Run it with:  npm run tools
import { client, DEFAULT_MODEL } from "../lib/client.mjs";

// A fake "weather service" — in a real app this would be an HTTP call.
function getWeather({ city }) {
  const fake = { Lisbon: "19°C, sunny", Oslo: "2°C, snow", Cairo: "28°C, clear" };
  return fake[city] ?? "unknown";
}

const tools = [
  {
    type: "function",
    function: {
      name: "get_weather",
      description: "Get the current weather for a city.",
      parameters: {
        type: "object",
        properties: { city: { type: "string", description: "City name, e.g. Lisbon" } },
        required: ["city"],
      },
    },
  },
];

const messages = [{ role: "user", content: "What's the weather in Lisbon right now?" }];

// 1. First call: the model decides whether to use a tool.
const first = await client.chat.completions.create({ model: DEFAULT_MODEL, messages, tools });
const wants = first.choices[0].message;
messages.push(wants);

// 2. Run any tools the model asked for, and append the results.
for (const call of wants.tool_calls ?? []) {
  const args = JSON.parse(call.function.arguments);
  const result = getWeather(args);
  console.log(`[tool] get_weather(${args.city}) -> ${result}`);
  messages.push({ role: "tool", tool_call_id: call.id, content: result });
}

// 3. Second call: the model turns the tool result into a final answer.
const final = await client.chat.completions.create({ model: DEFAULT_MODEL, messages, tools });
console.log(`\n${final.choices[0].message.content}`);

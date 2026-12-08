// 03 — List the available models
//
// GET /v1/models returns every model you can call, grouped here by provider.
// Use any `id` from this list as the `model` in the other examples.
// Run it with:  npm run models
import { client } from "../lib/client.mjs";

const { data } = await client.models.list();

const byProvider = new Map();
for (const m of data) {
  const owner = m.owned_by || "Other";
  if (!byProvider.has(owner)) byProvider.set(owner, []);
  byProvider.get(owner).push(m.id);
}

console.log(`${data.length} models available:\n`);
for (const [owner, ids] of byProvider) {
  console.log(owner);
  for (const id of ids) console.log(`  ${id}`);
  console.log();
}

import test from "node:test";
import assert from "node:assert/strict";
import { searchKnowledge, onRequestGet, onRequestPost } from "../functions/api/knowledge.js";

test("knowledge search finds JT products by name and returns source routes", () => {
  for (const [query, id, route] of [
    ["JT Code debugging", "jt-code", "/jt-apps/jt-code/"],
    ["JT Studio audio", "jt-studio", "/jt-apps/jt-studio/"],
    ["Agent Jeff desktop control", "agent-jeff", "/jt-apps/agent-jeff/"],
    ["JT Account login", "jt-account", "/signin.html"],
    ["Gmail and Slack connectors", "connectors", "/integrations.html"]
  ]) {
    const result = searchKnowledge(query, 5);
    assert.ok(result.some(item => item.id === id), "Expected knowledge result for " + query);
    assert.equal(result.find(item => item.id === id).url, route);
  }
});

test("knowledge search ranks exact product names above generic matches", () => {
  const result = searchKnowledge("JT Motion video timeline editing", 5);
  assert.equal(result[0].id, "jt-motion");
});

test("knowledge search is bounded and ignores empty queries", () => {
  assert.deepEqual(searchKnowledge("   "), []);
  assert.ok(searchKnowledge("JT apps", 100).length <= 8);
});

test("knowledge API exposes only index metadata on GET", async () => {
  const response = await onRequestGet();
  const body = await response.json();
  assert.equal(response.status, 200);
  assert.equal(body.service, "Jeff AI Knowledge");
  assert.ok(body.documents >= 10);
  assert.equal(body.searchable, true);
});

test("knowledge API rejects cross-origin search requests", async () => {
  const request = new Request("https://jt.example/api/knowledge", {
    method: "POST", headers: { origin: "https://evil.example", "content-type": "application/json" },
    body: JSON.stringify({ query: "JT Code" })
  });
  const response = await onRequestPost({ request });
  assert.equal(response.status, 403);
});

test("knowledge API returns bounded search results", async () => {
  const request = new Request("https://jt.example/api/knowledge", {
    method: "POST", headers: { origin: "https://jt.example", "content-type": "application/json" },
    body: JSON.stringify({ query: "How does JT Code help with debugging?", limit: 3 })
  });
  const response = await onRequestPost({ request });
  const body = await response.json();
  assert.equal(response.status, 200);
  assert.ok(body.results.length <= 3);
  assert.ok(body.results.some(item => item.id === "jt-code"));
});

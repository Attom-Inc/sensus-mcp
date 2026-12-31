// Zero-dependency smoke check against live https://sensus.so/v1/mcp (Node 20+).
const MCP_URL = "https://sensus.so/v1/mcp";

async function rpc(id, method, params) {
  const res = await fetch(MCP_URL, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      accept: "application/json, text/event-stream",
    },
    body: JSON.stringify({ jsonrpc: "2.0", id, method, ...(params ? { params } : {}) }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} on ${method}`);
  return res.json();
}

const list = await rpc(1, "tools/list");
const tools = (list?.result?.tools || []).map((t) => t.name);
console.log("Tools:", tools.join(", "));
if (!tools.includes("verify")) throw new Error("Expected verify tool in tools/list");

const check = await rpc(2, "tools/call", {
  name: "verify",
  arguments: {
    source: "sandbox",
    name: "Harbor Plumbing",
    city: "Tampa",
    state: "FL",
  },
});
const structured = check?.result?.structuredContent;
if (!structured || structured.match !== "matched") {
  throw new Error(`Unexpected verify response: ${JSON.stringify(check)}`);
}
console.log("Verified sandbox:", {
  match: structured.match,
  name: structured.entity?.name,
  activeLicense: structured.activeLicense,
  asOf: structured.asOf,
});

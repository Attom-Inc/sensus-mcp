# Sensus MCP Connector

Official Model Context Protocol (MCP) connector guide and server card for **Sensus** — verifiable US service-business license and registration records with official source provenance, as-of dates, and honest `unknown` markings when no service license match exists.

- **Live Streamable HTTP endpoint:** `https://sensus.so/v1/mcp`
- **Server Card:** https://sensus.so/v1/mcp/server-card
- **MCP discovery document:** https://sensus.so/.well-known/mcp.json
- **OpenAPI schema:** https://sensus.so/v1/openapi.json
- **Developer portal:** https://sensus.so/developers
- **Methodology & evidence policy:** https://sensus.so/methodology
- **Open dataset (CC BY 4.0, 9,417,903 records, 56 US jurisdictions, 58 official sources):** https://github.com/Attom-Inc/sensus-open-dataset · Zenodo Version DOI [10.5281/zenodo.25900550](https://doi.org/10.5281/zenodo.25900550) (Concept DOI [10.5281/zenodo.25841742](https://doi.org/10.5281/zenodo.25841742)) · [Hugging Face](https://huggingface.co/datasets/Djm12/sensus-us-service-businesses) · [Kaggle](https://www.kaggle.com/datasets/davidmotta/sensus-us-service-business-register-9-states)
- **Official MCP Registry (`so.sensus/trust` v1.0.0):** https://registry.modelcontextprotocol.io/v0.1/servers/so.sensus%2Ftrust/versions/latest · **PulseMCP:** https://www.pulsemcp.com/servers?q=sensus
- **National Register Report (2026):** https://sensus.so/reports/us-service-business-register-2026

> **No API key required for `verify`.** Search and snapshot change feeds require a pilot or production key passed in the `x-pilot-key` header (request one at `hello@sensus.so`). Payment never alters any fact, license status, or ranking.

---

## 1-Command Setup

### Claude Code

```bash
claude mcp add --transport http sensus https://sensus.so/v1/mcp
```

### Cursor / VS Code / Windsurf (`mcp.json`)

```json
{
  "mcpServers": {
    "sensus": {
      "type": "http",
      "url": "https://sensus.so/v1/mcp"
    }
  }
}
```

### Claude Desktop (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "sensus": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://sensus.so/v1/mcp"]
    }
  }
}
```

### Optional API Key (`search` & `changes`)

Add the header only if you have a pilot or production key:

```json
{
  "mcpServers": {
    "sensus": {
      "type": "http",
      "url": "https://sensus.so/v1/mcp",
      "headers": {
        "x-pilot-key": "<YOUR_SENSUS_API_KEY>"
      }
    }
  }
}
```

---

## Available Tools (Live on `https://sensus.so/v1/mcp`)

| Tool | Auth | Purpose |
| --- | --- | --- |
| `verify` | None required | Match one service business by trade name + city/state, or official identifier. Returns `match` (`matched` / `none`), `activeLicense` (`yes` / `no` / `unknown`), `source`, `asOf`, and an embedded proof payload. |
| `search` | `x-pilot-key` | Search business trade names across live public registers by `name`, `city`, `region`, `category`, `businessType`, `source`, and `limit`. |
| `changes` | `x-pilot-key` | Snapshot diffs (`new`, `changed`, `lapsed`) since an ISO date or `week`. |

### Guardrails & Citation Rules

- **Cite exact fields:** `name`, `activeLicense`, `source`, and `asOf`.
- **Never guess licenses:** A miss is `match: "none"` and `activeLicense: "unknown"`. Business/tax registrations return `unknown` for occupational licenses unless matched to an official license register.
- **Business entities only:** Do not send personal names. Sensus does not return street addresses, phones, emails, or contact persons.
- **Not a ranking or review:** Sensus reports official record facts and explicitly marks unknowns.

---

## Quick Smoke Test (Zero Dependencies, Node 20+)

```bash
node examples/verify-smoke.mjs
```

Calls `tools/list` and `tools/call` (`verify` against the fictional `sandbox` fixture) on live `https://sensus.so/v1/mcp`.

---

## License

Connector documentation, `server.json`, and example scripts in this repository are licensed under the [MIT License](./LICENSE). Public business-record data returned by Sensus is governed by the source attributions and terms documented at https://sensus.so/methodology and in `manifest.json`.

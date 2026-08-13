# OsoAhia agent skills

[![Validate bundle](https://github.com/f-5-labs/osoahia-agent-skills/actions/workflows/validate.yml/badge.svg)](https://github.com/f-5-labs/osoahia-agent-skills/actions/workflows/validate.yml)

Governed AI workflows for businesses running on [OsoAhia](https://osoahia.app). This bundle connects an agent to OsoAhia's authenticated MCP server and adds seven focused skills for operations, customers, purchasing, invoicing, reporting, inventory, and expenses.

## Install

### Codex

```bash
codex plugin marketplace add f-5-labs/osoahia-agent-skills
codex plugin add osoahia@osoahia
```

### Claude

```text
/plugin marketplace add f-5-labs/osoahia-agent-skills
/plugin install osoahia@osoahia
```

### Any MCP client

```json
{
  "mcpServers": {
    "osoahia": {
      "type": "http",
      "url": "https://api.osoahia.app/mcp"
    }
  }
}
```

### Portable skills

```bash
npx skills add f-5-labs/osoahia-agent-skills
```

The first protected tool call opens OsoAhia browser sign-in and consent. No API key or business credential should be pasted into an agent. The hosted connection becomes available when the companion OsoAhia MCP foundation is deployed.

## Skills

| Skill | Best for | Access |
| --- | --- | --- |
| [`osoahia-business-operations`](./skills/osoahia-business-operations) | Cross-module setup and operating reviews | Read only |
| [`osoahia-customer-insights`](./skills/osoahia-customer-insights) | Finding and reviewing customer records | Read only |
| [`osoahia-purchasing-oversight`](./skills/osoahia-purchasing-oversight) | Supplier and purchase-order review | Read only |
| [`osoahia-invoice-review`](./skills/osoahia-invoice-review) | AP/AR invoice, line, and payment review | Read only |
| [`osoahia-financial-reporting`](./skills/osoahia-financial-reporting) | Authoritative server-side report analysis | Read only |
| [`osoahia-inventory-management`](./skills/osoahia-inventory-management) | Product updates and absolute stock reconciliation | Explicit writes |
| [`osoahia-expense-management`](./skills/osoahia-expense-management) | Review and retry-safe expense entry | Explicit writes |

## Governance boundary

The server exposes 19 tools. Sixteen are read-only. The only writes are:

- `osoahia_upsert_product`
- `osoahia_set_stock_quantity`
- `osoahia_upsert_expense`

Every tool remains constrained by OAuth scope, the user's current tenant membership and role, enabled modules, and assigned-location policy. The plugin cannot switch tenants, elevate a role, bypass setup readiness, or call unexposed OsoAhia APIs.

Delete, archive, void, banking, payment, payroll, tax filing, user administration, and platform administration mutations are not available. OCR, receipt upload, product-image generation, image refinement, and catalog image upload are roadmap workflows—not capabilities of this release. See [the governance reference](./references/governance.md) and [roadmap boundary](./ROADMAP.md).

## Validate

```bash
node scripts/validate.mjs
```

The validator checks manifest version parity, the exact seven-skill set, the 19-tool contract, skill metadata, MCP wiring, and 21 routing/safety scenarios.

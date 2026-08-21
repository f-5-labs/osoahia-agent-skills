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
| [`osoahia-customer-management`](./skills/osoahia-customer-management) | Customer lookup, duplicate checks, and confirmed upserts | Explicit writes |
| [`osoahia-purchasing-management`](./skills/osoahia-purchasing-management) | Suppliers, contacts, PO drafts, submission, placement, and owner approval | Explicit writes |
| [`osoahia-invoice-review`](./skills/osoahia-invoice-review) | AP/AR invoice, line, and payment review | Read only |
| [`osoahia-financial-reporting`](./skills/osoahia-financial-reporting) | Authoritative server-side report analysis | Read only |
| [`osoahia-inventory-management`](./skills/osoahia-inventory-management) | Product updates and absolute stock reconciliation | Explicit writes |
| [`osoahia-expense-management`](./skills/osoahia-expense-management) | Review and retry-safe expense entry | Explicit writes |

## Governance boundary

The server defines 29 edition-neutral, module-prefixed tools. Each deployment advertises only the subset supported by its product edition and capabilities, then narrows that set by the signed-in user's current role, consented OAuth scopes, and enabled tenant modules. Eighteen catalog entries are read-only. The governed writes are:

- `inventory_upsert_product`
- `inventory_set_stock_quantity`
- `suppliers_po_upsert_expense`
- `customers_crm_upsert_customer`
- `suppliers_po_upsert_supplier`
- `suppliers_po_upsert_supplier_contact`
- `suppliers_po_create_purchase_order_draft`
- `suppliers_po_edit_purchase_order_draft`
- `suppliers_po_submit_purchase_order_for_approval`
- `suppliers_po_place_purchase_order`
- `suppliers_po_approve_purchase_order`

Every tool remains constrained by the server-selected edition, OAuth scope, the user's current tenant membership and role, enabled modules, and assigned-location policy. The plugin cannot select an edition, switch tenants, elevate a role, bypass setup readiness, or call unexposed OsoAhia APIs.

Delete, archive, void, purchase-order receiving, supplier notification, invoice creation or posting, banking, payment, payroll, tax filing, user administration, and platform administration mutations are not available. OCR, receipt upload, product-image generation, image refinement, and catalog image upload are roadmap workflows—not capabilities of this release. See [the governance reference](./references/governance.md) and [roadmap boundary](./ROADMAP.md).

## Validate

```bash
node scripts/validate.mjs
```

The validator checks manifest version parity, the exact seven-skill set, the 29-tool contract, skill metadata, MCP wiring, and 28 routing/safety scenarios.

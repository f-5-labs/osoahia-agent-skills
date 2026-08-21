---
name: osoahia-purchasing-management
description: Review and maintain OsoAhia suppliers and contacts, and prepare or advance purchase orders through governed MCP tools. Use for supplier lookup or upsert, contact updates, purchase-order review, draft creation or editing, submission, direct placement, or owner approval. Writes require owner or manager access and matching suppliers:write or purchases:write consent; approval is owner-only. It never receives stock, sends orders, records invoices or payments, or deletes records.
---

# OsoAhia Purchasing Management

Use this skill for supplier master data and pre-receipt purchase-order work. Keep supplier edits separate from purchase-order lifecycle decisions and confirm every write stage.

## Workflow

1. Call `core_whoami`, `core_list_modules`, and `core_list_locations`. Confirm `suppliers_po` is enabled and use only a returned stockable destination ID.
2. Read before writing:
   - search `suppliers_po_list_suppliers` before creating or selecting a supplier;
   - use `suppliers_po_list_supplier_contacts` before changing contacts;
   - use `suppliers_po_list_purchase_orders` and `suppliers_po_get_purchase_order` before editing or advancing an order;
   - use inventory reads for product and variant IDs; use a free-text line only when the item is not yet cataloged.
3. Supplier and contact writes are whole-record upserts. Read first, carry forward every field that must not be cleared, reset, or reactivated, and preserve an existing ID when updating. Supplier legal form and service category are required tax classifications and must come from verified evidence, never generic defaults. For a new record, generate one stable UUID once and reuse it on retries. Present fields and obtain explicit confirmation.
4. To create a draft, generate a stable UUID and identify the destination, supplier if known, functional currency, PO number, notes, and every line. Calculate quantities and unit costs for review, but treat OsoAhia's server-derived line totals and subtotal as authoritative. Confirm, call `suppliers_po_create_purchase_order_draft`, then re-read it.
5. Use `suppliers_po_edit_purchase_order_draft` only while status is `draft`. It replaces the editable header and full line set, so carry forward every line the user intends to retain.
6. Treat each lifecycle step as a distinct approval:
   - `suppliers_po_submit_purchase_order_for_approval` moves a draft to `pending_approval`;
   - `suppliers_po_place_purchase_order` moves a draft directly to `ordered` only when the user explicitly chooses that path;
   - `suppliers_po_approve_purchase_order` is visible only to an owner and applies only to a pending order.
   Re-read immediately before the action, summarize the commitment, confirm, run one action, and re-read.

## Safety

- Never invent supplier, location, product, variant, or purchase-order IDs. Generate a new ID only for the new record being created.
- Do not combine draft creation with submission, placement, or approval in one unreviewed sequence.
- Do not claim the supplier was notified; these tools do not send the order.
- Never receive inventory, create an AP invoice, record payment, delete a supplier/contact, cancel an order, or post a journal.
- A manager cannot approve a pending order. If the approval tool is absent, report the role boundary.
- Reusing a creation UUID prevents duplicate creation; after an uncertain result, read before retrying.

Use the [tool catalog](../../references/tool-catalog.md), [write contracts](../../references/write-contracts.md), [governance rules](../../references/governance.md), and [error guide](../../references/errors.md).

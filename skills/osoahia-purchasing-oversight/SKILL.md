---
name: osoahia-purchasing-oversight
description: Review OsoAhia suppliers and purchase orders with tenant- and location-aware read tools. Use for supplier lookup, open-order review, purchase-order detail checks, line-item inspection, or identifying purchasing follow-ups. This skill is not for creating, approving, receiving, cancelling, paying, or editing suppliers or purchase orders.
---

# OsoAhia Purchasing Oversight

Inspect purchasing evidence without changing procurement state.

## Workflow

1. Call `osoahia_whoami`; verify the relevant `suppliers:read` or `purchases:read` scope.
2. Confirm the `suppliers_po` module is enabled with `osoahia_list_modules`.
3. Use `osoahia_list_suppliers` for an exact party lookup or `osoahia_list_purchase_orders` for an order review. Respect the assigned location shown by `osoahia_whoami`.
4. Use only a returned UUID with `osoahia_get_purchase_order` to retrieve the order and line items.
5. Summarize status, supplier, location, dates, amounts, and discrepancies directly supported by the records.

## Safety

- Do not guess supplier or purchase-order IDs.
- Do not promise that an order was approved, received, cancelled, or paid; these writes are unavailable.
- Do not equate a purchase order with an accounts-payable invoice. Use the invoice skill when invoice evidence is required.
- Keep totals in the units returned by OsoAhia and label any calculation as an inference.

Use the [tool catalog](../../references/tool-catalog.md) and [governance rules](../../references/governance.md).

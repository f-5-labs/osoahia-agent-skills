---
name: osoahia-invoice-review
description: Inspect OsoAhia accounts-payable and accounts-receivable invoices, line items, and recorded payments. Use for invoice lookup, balance review, payment-history questions, AP or AR triage, and source-record checks before reporting. This skill does not OCR documents and is not for creating, editing, approving, voiding, paying, emailing, or uploading invoices.
---

# OsoAhia Invoice Review

Review posted OsoAhia invoice records without changing them.

## Workflow

1. Call `core_whoami`; verify `invoices:read`.
2. Confirm the `invoicing` module is enabled.
3. Call `invoicing_list_invoices` with `kind: ap` for supplier bills, `kind: ar` for customer invoices, and `party_id` only when it was resolved from OsoAhia.
4. Resolve the exact invoice UUID, then call `invoicing_get_invoice` for its line items and recorded payments.
5. Report document identity, party, dates, status, totals, lines, payments, and apparent outstanding balance. Clearly label arithmetic you derive yourself.

## Safety

- Do not treat photographs, PDFs, or pasted OCR text as a stored OsoAhia invoice.
- Do not claim to upload, approve, void, pay, send, or edit an invoice; no write tool exists.
- Do not silently switch AP and AR.
- For authoritative ledger conclusions, route to `osoahia-financial-reporting` rather than relying on a single invoice.

See the [tool catalog](../../references/tool-catalog.md) and [roadmap boundary](../../ROADMAP.md).

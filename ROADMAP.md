# Capability roadmap boundary

This repository documents agent workflows only after matching MCP tools exist. A skill must not imply that prose instructions can bypass the server's tool, role, scope, module, location, or accounting boundaries.

## Available in 0.1.0

- Read setup readiness, enabled modules, products, stock, expenses, customers, suppliers, purchase orders, invoices, and reports.
- Create or update a product without embedding stock.
- Reconcile stock to an explicit physical target through the audited inventory workflow.
- Create or update an expense with a stable UUID through the durable accounting workflow.

## Planned, not available

- OCR and structured extraction from receipts or supplier invoices.
- Trusted receipt/document upload and attachment.
- Product-image generation, background cleanup, refinement, and upload.
- Drafting catalog descriptions from shop photographs.
- Purchase-order, invoice, payment, banking, payroll, tax, deletion, archival, and platform-admin writes.

Each future capability should land as a narrowly scoped application use case, MCP tool, authorization contract, regression test, and focused skill update. High-impact writes should remain confirmable and auditable.

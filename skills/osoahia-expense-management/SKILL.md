---
name: osoahia-expense-management
description: Inspect and safely record OsoAhia expenses through role-aware MCP tools. Use to review spend, enter a confirmed receipt-derived expense, or correct a known expense using a stable UUID. Writes require owner, manager, or accountant access and explicit intent; this skill is not for OCR, receipt upload, voiding, deleting, paying, or fabricating unclear tax and supplier details.
---

# OsoAhia Expense Management

Use evidence-led, retry-safe expense entry. Any receipt text or image interpretation produced outside OsoAhia is a draft until the user confirms it.

## Workflow

1. Call `core_whoami`, `core_list_modules`, and `core_setup_readiness`. A write requires `expenses:write`, an owner, manager, or accountant role, the Suppliers and Purchasing module, and permitted location access.
2. Call `suppliers_po_list_expenses` to check for a likely duplicate. Resolve supplier and location IDs from OsoAhia when relevant.
3. Present description, date, category, gross amount, VAT amount, currency, payment method, supplier, receipt URL, and location for confirmation.
4. Generate one stable UUID for this business expense and call `suppliers_po_upsert_expense`. Reuse that UUID on any retry.
5. Read expenses again and report the created or updated record and any accounting setup rejection.

## Safety

- Amount and VAT are integer minor currency units; VAT cannot exceed the gross amount.
- When currency is omitted, the server derives the organisation's functional currency. Never substitute an edition or country default.
- Do not invent VAT, supplier, payment method, date, category, or location from an unclear receipt.
- Managers must remain within their assigned location.
- Receipt URLs must already come from a trusted upload path. Never expose local paths or claim this skill uploaded a file.
- Do not void, delete, pay, reimburse, or OCR expenses; those operations are unavailable.

Read the exact [write contracts](../../references/write-contracts.md) before any mutation.

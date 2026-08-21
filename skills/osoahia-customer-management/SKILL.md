---
name: osoahia-customer-management
description: Find, create, or update OsoAhia customer records through role-aware MCP tools. Use when the user asks to look up customers, check duplicates, add customers, correct customer details, or prepare customer data from supplied evidence. Writes require owner or manager access, customers:write consent, a stable UUID for new records, and explicit confirmation. It never deletes customers, creates invoices, or records payments.
---

# OsoAhia Customer Management

Use exact OsoAhia records for customer master-data work. Customer writes change contact and credit-reference data but do not create sales, invoices, receipts, or ledger entries.

## Workflow

1. Call `core_whoami`. A write requires owner or manager role and `customers:write`; reads require `customers:read`.
2. Call `core_list_modules`; continue only when `customers_crm` is enabled.
3. Search with `customers_crm_list_customers` before proposing a create. Use the narrowest name, phone, email, or business-name fragment and a bounded limit. Do not expose unrelated matches.
4. Resolve ambiguous matches with the user before calling `customers_crm_get_customer` on an exact returned UUID.
5. If updating, preserve the existing customer ID. If creating, generate one stable UUID once and retain it for every retry. Never substitute the tenant ID or another record ID.
6. Present the exact proposed fields, identify whether the action creates or updates, and get explicit user confirmation immediately before `customers_crm_upsert_customer`.
7. Re-read the customer with `customers_crm_get_customer` and report the persisted ID and material fields.

## Safety

- Never infer that similar names are the same customer.
- Never infer a phone, email, tax number, credit limit, address, or geography from weak evidence.
- Treat OCR or imported contact data as a draft and call out uncertain characters before confirmation.
- Do not overwrite useful fields with blanks unless the user explicitly asks to clear them.
- Never create invoices, record payments, change stock, delete or merge a customer, or alter runner credit activity.
- If the write tool is missing, explain the current role or OAuth boundary; do not seek another tenant, credential, or API.

Use the [tool catalog](../../references/tool-catalog.md), [write contracts](../../references/write-contracts.md), and [error guide](../../references/errors.md).

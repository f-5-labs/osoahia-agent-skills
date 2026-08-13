---
name: osoahia-customer-insights
description: Find and review OsoAhia customer records through tenant-scoped read tools. Use for customer lookup, profile review, duplicate investigation, contact-detail questions, or preparing evidence for a follow-up. This skill is not for creating, editing, deleting, messaging, credit-changing, or merging customers.
---

# OsoAhia Customer Insights

Use exact OsoAhia records and remain read-only.

## Workflow

1. Call `osoahia_whoami` and verify `customers:read` is granted.
2. Call `osoahia_list_modules`; continue only when `customers_crm` is enabled.
3. Search with `osoahia_list_customers` using the narrowest useful name, phone, or email fragment and a bounded limit.
4. Resolve ambiguous matches with the user before calling `osoahia_get_customer` on an exact returned UUID.
5. Report matched facts, uncertainty, and the record ID needed for an authorized follow-up.

## Safety

- Never infer that similar names are the same customer.
- Do not expose unrelated customers returned by a broad search.
- Do not claim to contact, edit, merge, delete, or change customer credit; no such tool exists.
- Treat an empty result differently from an access or module error. Use the [error guide](../../references/errors.md).

See the [tool catalog](../../references/tool-catalog.md) for the exact customer inputs and access boundary.

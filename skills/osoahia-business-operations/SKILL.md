---
name: osoahia-business-operations
description: Review an OsoAhia business through its role-aware MCP tools. Use for operating reviews, setup readiness, cross-module administrative triage, or questions spanning inventory, customers, suppliers, purchases, invoices, expenses, and reports. This skill is strictly read-only and is not for changing products, stock, expenses, payments, users, or settings.
---

# OsoAhia Business Operations

Produce a concise, evidence-backed operating review while leaving every business record unchanged.

## Workflow

1. Call `osoahia_whoami`. State the effective role and organisation boundary without exposing OAuth internals.
2. Call `osoahia_list_modules` and `osoahia_setup_readiness` before interpreting missing financial or inventory data.
3. Choose the smallest relevant read tools from the [tool catalog](../../references/tool-catalog.md). Do not enumerate every module for a narrow question.
4. Separate returned facts from inference. Preserve record IDs only when they make a recommended follow-up actionable.
5. Summarize findings by urgency, business impact, evidence, and next safe action.

## Boundaries

- Do not call any write tool under this skill, even if the user has write scopes.
- Never invent IDs, totals, dates, currencies, locations, stock counts, or enabled capabilities.
- Treat monetary values as integer minor currency units unless a result explicitly says otherwise.
- If a role, module, scope, location, or setup check denies access, explain the boundary and stop that branch.
- Use `osoahia_run_report` for authoritative financial conclusions; do not reconstruct a ledger result from partial lists.

Read [governance](../../references/governance.md) before handling access errors or cross-module requests.

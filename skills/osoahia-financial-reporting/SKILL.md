---
name: osoahia-financial-reporting
description: Discover and run authoritative OsoAhia server-side reports for financial and operational analysis. Use for profit and loss, balance sheet, cash flow, aging, inventory valuation, VAT, management, or other catalog-listed reports. Requires an owner, accountant, or super-admin role and is not for filing taxes, posting journals, changing policy, or inventing unsupported report IDs.
---

# OsoAhia Financial Reporting

Use the server's report registry and calculations as the source of truth.

## Workflow

1. Call `osoahia_whoami`; verify role is owner, accountant, or super-admin and `reports:read` is granted.
2. Confirm the `reports` module is enabled and check `osoahia_setup_readiness` when setup could affect the requested result.
3. Always call `osoahia_report_catalog` before running a report. Select only a returned runnable ID and follow its parameter contract.
4. Call `osoahia_run_report` with explicit `from`/`to`, `as_of`, preset, basis, or location only where the catalog permits it.
5. State period, basis, currency or units, authoritative totals, notable drivers, and limitations. Distinguish report output from your interpretation.

## Safety

- Never invent a report ID or retry around a disabled-module or role denial.
- Do not recompute authoritative persisted totals from partial transactions.
- Do not claim that reading a VAT or tax report files a return or changes compliance state.
- Do not silently choose cash versus accrual when the user's intent or report contract is ambiguous.

Use the [tool catalog](../../references/tool-catalog.md) and [error guide](../../references/errors.md).

# OsoAhia MCP tool catalog

The 0.2.0 server defines 29 tools. Each connection advertises only the subset allowed by both the signed-in user's current role and consented OAuth scopes. Tool results remain tenant-scoped, list limits are bounded, and module and location policy are enforced when a tool runs.

| Tool | Scope | Module | Access | Role boundary |
| --- | --- | --- | --- | --- |
| `osoahia_whoami` | `tenant:read` | Core | Read | Any connected member |
| `osoahia_list_modules` | `tenant:read` | Core | Read | Any connected member |
| `osoahia_setup_readiness` | `tenant:read` | Core | Read | Any connected member |
| `osoahia_list_locations` | `tenant:read` | Core | Read | Owner, manager, cashier, accountant, super-admin, or employee; assignment policy applies |
| `osoahia_list_products` | `inventory:read` | Inventory | Read | Owner, manager, cashier, accountant, super-admin, or employee; location policy applies |
| `osoahia_get_product` | `inventory:read` | Inventory | Read | Owner, manager, cashier, accountant, super-admin, or employee; location policy applies |
| `osoahia_list_stock_levels` | `inventory:read` | Inventory | Read | Owner, manager, cashier, accountant, super-admin, or employee; location policy applies |
| `osoahia_upsert_product` | `inventory:write` | Inventory | Write | Owner or manager; location policy applies |
| `osoahia_set_stock_quantity` | `inventory:write` | Inventory | Write | Owner or manager; location and setup policy apply |
| `osoahia_list_expenses` | `expenses:read` | Suppliers and Purchasing | Read | Owner, manager, or accountant; location policy applies |
| `osoahia_upsert_expense` | `expenses:write` | Suppliers and Purchasing | Write | Owner, manager, or accountant; location and setup policy apply |
| `osoahia_list_customers` | `customers:read` | Customers CRM | Read | Owner, manager, cashier, accountant, super-admin, or employee |
| `osoahia_get_customer` | `customers:read` | Customers CRM | Read | Owner, manager, cashier, accountant, super-admin, or employee |
| `osoahia_upsert_customer` | `customers:write` | Customers CRM | Write | Owner or manager |
| `osoahia_list_suppliers` | `suppliers:read` | Suppliers and Purchasing | Read | Owner, manager, or accountant |
| `osoahia_list_supplier_contacts` | `suppliers:read` | Suppliers and Purchasing | Read | Owner, manager, or accountant |
| `osoahia_upsert_supplier` | `suppliers:write` | Suppliers and Purchasing | Write | Owner or manager |
| `osoahia_upsert_supplier_contact` | `suppliers:write` | Suppliers and Purchasing | Write | Owner or manager |
| `osoahia_list_purchase_orders` | `purchases:read` | Suppliers and Purchasing | Read | Owner, manager, or accountant; location policy applies |
| `osoahia_get_purchase_order` | `purchases:read` | Suppliers and Purchasing | Read | Owner, manager, or accountant; location policy applies |
| `osoahia_create_purchase_order_draft` | `purchases:write` | Suppliers and Purchasing | Write | Owner or manager; location policy applies |
| `osoahia_edit_purchase_order_draft` | `purchases:write` | Suppliers and Purchasing | Write | Owner or manager; draft and location policy apply |
| `osoahia_submit_purchase_order_for_approval` | `purchases:write` | Suppliers and Purchasing | Write | Owner or manager; draft only |
| `osoahia_place_purchase_order` | `purchases:write` | Suppliers and Purchasing | Write | Owner or manager; draft only |
| `osoahia_approve_purchase_order` | `purchases:write` | Suppliers and Purchasing | Write | Owner only; pending approval only |
| `osoahia_list_invoices` | `invoices:read` | Invoicing | Read | Owner, manager, or accountant |
| `osoahia_get_invoice` | `invoices:read` | Invoicing | Read | Owner, manager, or accountant |
| `osoahia_report_catalog` | `reports:read` | Reports | Read | Owner, accountant, or super-admin |
| `osoahia_run_report` | `reports:read` | Reports | Read | Owner, accountant, or super-admin |

## Read input summary

- `osoahia_list_locations` has no input and returns only locations visible to the current membership assignment.
- Product lists accept optional `location_id`, `query`, and a limit up to 200. Stock lists accept optional location and a limit up to 500.
- Customer and supplier searches accept an optional query and a limit up to 200. Supplier contacts require an exact supplier UUID.
- Expense and purchase-order lists accept optional location and a limit up to 200.
- Invoice lists accept optional `kind` (`ap` or `ar`), party UUID, and a limit up to 200.
- Detail tools require an exact UUID returned by OsoAhia.
- `osoahia_run_report` requires a catalog-listed report ID and supports only parameters declared by that report: date range, as-of date, preset, cash/accrual basis, or location.

Read [write-contracts.md](write-contracts.md) for the eleven mutations. These descriptions do not override schemas published by the live MCP server.

# OsoAhia MCP tool catalog

The 0.1.0 server publishes exactly 19 tools. Tool results are tenant-scoped, and list limits are bounded by the server.

| Tool | Scope | Module | Access | Additional role boundary |
| --- | --- | --- | --- | --- |
| `osoahia_whoami` | `tenant:read` | Core | Read | Any connected member |
| `osoahia_list_modules` | `tenant:read` | Core | Read | Any connected member |
| `osoahia_setup_readiness` | `tenant:read` | Core | Read | Any connected member |
| `osoahia_list_products` | `inventory:read` | Inventory | Read | Location policy applies |
| `osoahia_get_product` | `inventory:read` | Inventory | Read | Location policy applies |
| `osoahia_list_stock_levels` | `inventory:read` | Inventory | Read | Location policy applies |
| `osoahia_upsert_product` | `inventory:write` | Inventory | Write | Owner or manager; location policy applies |
| `osoahia_set_stock_quantity` | `inventory:write` | Inventory | Write | Owner or manager; location policy applies |
| `osoahia_list_expenses` | `expenses:read` | Suppliers and Purchasing | Read | Location policy applies |
| `osoahia_upsert_expense` | `expenses:write` | Suppliers and Purchasing | Write | Owner, manager, or accountant; location policy applies |
| `osoahia_list_customers` | `customers:read` | Customers CRM | Read | Any scoped member |
| `osoahia_get_customer` | `customers:read` | Customers CRM | Read | Any scoped member |
| `osoahia_list_suppliers` | `suppliers:read` | Suppliers and Purchasing | Read | Location policy applies |
| `osoahia_list_purchase_orders` | `purchases:read` | Suppliers and Purchasing | Read | Location policy applies |
| `osoahia_get_purchase_order` | `purchases:read` | Suppliers and Purchasing | Read | Location policy applies |
| `osoahia_list_invoices` | `invoices:read` | Invoicing | Read | Any scoped member |
| `osoahia_get_invoice` | `invoices:read` | Invoicing | Read | Any scoped member |
| `osoahia_report_catalog` | `reports:read` | Reports | Read | Owner, accountant, or super-admin |
| `osoahia_run_report` | `reports:read` | Reports | Read | Owner, accountant, or super-admin |

## Read input summary

- Product lists accept optional `location_id`, `query`, and a limit up to 200. Stock lists accept optional location and a limit up to 500.
- Customer and supplier searches accept an optional query and a limit up to 200.
- Expense and purchase-order lists accept optional location and a limit up to 200.
- Invoice lists accept optional `kind` (`ap` or `ar`), party UUID, and a limit up to 200.
- Detail tools require an exact UUID returned by OsoAhia.
- `osoahia_run_report` requires a catalog-listed report ID and supports only the parameters declared by that report: date range, as-of date, preset, cash/accrual basis, or location.

Read [write-contracts.md](write-contracts.md) for the three mutations. These descriptions do not override the schemas published by the live MCP server.

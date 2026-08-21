# OsoAhia MCP tool catalog

The 0.4.0 server defines 29 edition-neutral, module-prefixed catalog entries. Each deployment first removes tools outside its server-selected product edition or capability set, then advertises only the subset allowed by the signed-in user's current role, consented OAuth scopes, and enabled tenant modules. Tool results remain tenant-scoped, list limits are bounded, and edition, module, and location policy are rechecked when a tool runs.

| Tool | Scope | Module | Access | Role boundary |
| --- | --- | --- | --- | --- |
| `core_whoami` | `tenant:read` | Core | Read | Any connected member |
| `core_list_modules` | `tenant:read` | Core | Read | Any connected member |
| `core_setup_readiness` | `tenant:read` | Core | Read | Any connected member |
| `core_list_locations` | `tenant:read` | Core | Read | Owner, manager, cashier, accountant, super-admin, or employee; assignment policy applies |
| `inventory_list_products` | `inventory:read` | Inventory | Read | Owner, manager, cashier, accountant, super-admin, or employee; location policy applies |
| `inventory_get_product` | `inventory:read` | Inventory | Read | Owner, manager, cashier, accountant, super-admin, or employee; location policy applies |
| `inventory_list_stock_levels` | `inventory:read` | Inventory | Read | Owner, manager, cashier, accountant, super-admin, or employee; location policy applies |
| `inventory_upsert_product` | `inventory:write` | Inventory | Write | Owner or manager; location policy applies |
| `inventory_set_stock_quantity` | `inventory:write` | Inventory | Write | Owner or manager; location and setup policy apply |
| `suppliers_po_list_expenses` | `expenses:read` | Suppliers and Purchasing | Read | Owner, manager, or accountant; location policy applies |
| `suppliers_po_upsert_expense` | `expenses:write` | Suppliers and Purchasing | Write | Owner, manager, or accountant; location and setup policy apply |
| `customers_crm_list_customers` | `customers:read` | Customers CRM | Read | Owner, manager, cashier, accountant, super-admin, or employee |
| `customers_crm_get_customer` | `customers:read` | Customers CRM | Read | Owner, manager, cashier, accountant, super-admin, or employee |
| `customers_crm_upsert_customer` | `customers:write` | Customers CRM | Write | Owner or manager |
| `suppliers_po_list_suppliers` | `suppliers:read` | Suppliers and Purchasing | Read | Owner, manager, or accountant |
| `suppliers_po_list_supplier_contacts` | `suppliers:read` | Suppliers and Purchasing | Read | Owner, manager, or accountant |
| `suppliers_po_upsert_supplier` | `suppliers:write` | Suppliers and Purchasing | Write | Owner or manager |
| `suppliers_po_upsert_supplier_contact` | `suppliers:write` | Suppliers and Purchasing | Write | Owner or manager |
| `suppliers_po_list_purchase_orders` | `purchases:read` | Suppliers and Purchasing | Read | Owner, manager, or accountant; location policy applies |
| `suppliers_po_get_purchase_order` | `purchases:read` | Suppliers and Purchasing | Read | Owner, manager, or accountant; location policy applies |
| `suppliers_po_create_purchase_order_draft` | `purchases:write` | Suppliers and Purchasing | Write | Owner or manager; location policy applies |
| `suppliers_po_edit_purchase_order_draft` | `purchases:write` | Suppliers and Purchasing | Write | Owner or manager; draft and location policy apply |
| `suppliers_po_submit_purchase_order_for_approval` | `purchases:write` | Suppliers and Purchasing | Write | Owner or manager; draft only |
| `suppliers_po_place_purchase_order` | `purchases:write` | Suppliers and Purchasing | Write | Owner or manager; draft only |
| `suppliers_po_approve_purchase_order` | `purchases:write` | Suppliers and Purchasing | Write | Owner only; pending approval only |
| `invoicing_list_invoices` | `invoices:read` | Invoicing | Read | Owner, manager, or accountant; location policy applies |
| `invoicing_get_invoice` | `invoices:read` | Invoicing | Read | Owner, manager, or accountant; location policy applies |
| `reports_catalog` | `reports:read` | Reports | Read | Owner, accountant, or super-admin |
| `reports_run` | `reports:read` | Reports | Read | Owner, accountant, or super-admin |

## Read input summary

- `core_list_locations` has no input and returns only locations visible to the current membership assignment.
- Product lists accept optional `location_id`, `query`, and a limit up to 200. Exact product lookup includes accessible active variants even when no stock-level row exists. Stock lists accept optional location and a limit up to 500.
- Customer and supplier searches accept an optional query and a limit up to 200. Supplier contacts require an exact supplier UUID.
- Expense and purchase-order lists accept optional location and a limit up to 200.
- Invoice lists accept optional `kind` (`ap` or `ar`), location, party UUID, and a limit up to 200. A party UUID requires an explicit kind; assigned-location users are automatically constrained to their assignment.
- Detail tools require an exact UUID returned by OsoAhia.
- `reports_run` requires a catalog-listed report ID and supports only parameters declared by that report: date range, as-of date, preset, cash/accrual basis, or location. Row limits apply to detail rows; formula and summary rows remain present.

Read [write-contracts.md](write-contracts.md) for the eleven mutations. These descriptions do not override schemas published by the live MCP server.

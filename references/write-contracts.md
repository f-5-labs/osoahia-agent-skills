# Write contracts

All eleven write tools require explicit user intent, the matching write scope, current server-side role authorization, an enabled module, and permitted location access where applicable. The live tool schema is authoritative. Tool discovery is filtered, so a role or OAuth grant may not receive every contract listed here.

## Product upsert

Tool: `inventory_upsert_product`

- Required: stable product `id` (UUID) and non-empty `name`.
- `stock_qty` must be `0`; use the stock tool for quantities.
- Prices are integer minor currency units. Cost and retail default to zero; partner price is optional and positive when supplied.
- Currency defaults to `NGN`.
- Inventory valuation is `wac` in this release.
- Base units: `unit`, `piece`, `box`, `pack`, `bag`, `roll`, `sheet`, `metre`, or `square_metre`.
- Other supported fields include location, category, SKU, emoji, trusted image URL, reorder level, active state, inventory tracking, backorder, automatic reorder, units per pack, and optional coverage per base unit.

Reuse the same UUID when retrying the same create. Re-read the product after success.

## Absolute stock reconciliation

Tool: `inventory_set_stock_quantity`

- Required: existing `product_id`, existing `location_id`, and non-negative integer `target_quantity`.
- Optional `variant_id` must identify an existing variant of that product.
- Reasons: `stock_count`, `damage`, `loss`, `found`, or `correction`.
- Notes are bounded to 500 characters.

The target is absolute, making an identical retry safe. Never derive a target from a product photo or use this tool for a relative increment.

## Expense upsert

Tool: `suppliers_po_upsert_expense`

- Required: stable expense `id` (UUID), non-empty description, positive integer gross `amount`, and `expense_date` in `YYYY-MM-DD`.
- Optional location and supplier IDs must be resolved from OsoAhia.
- Categories: `rent`, `utilities`, `salaries`, `contractors`, `staff_welfare`, `transport`, `marketing`, `bank_charges`, `office`, `repairs`, `supplies`, `maintenance`, `professional`, or `other`.
- Payment methods: `cash`, `transfer`, or `card`.
- Currency is an optional three-letter code; when omitted, the server derives the authenticated organisation's functional currency. Never substitute an edition or country default.
- VAT is a non-negative integer minor-unit amount and defaults to zero.
- A receipt URL must already be hosted at a trusted location; this release does not upload receipts.

Reuse the same UUID when retrying the same expense. Re-read expenses after success.

## Customer upsert

Tool: `customers_crm_upsert_customer`

- Required: stable customer `id`, non-empty `name`, and non-empty `phone`.
- Optional contact and identity fields include email, address, business name, country code, legal form, customer type, and notes. When country code is omitted for a new customer, the server derives it from the authenticated organisation rather than an edition default; preserve the returned value during updates.
- Tax and geography fields must come from verified evidence: tax number, state, local government area, state/LGA codes, street, postal zone, and region code.
- `credit_limit` is an integer minor-currency amount and must never be inferred.
- `runner_user_id` must identify an existing OsoAhia relationship, never a guessed ID.

Search for duplicates first. Reuse the existing UUID for updates or one newly generated stable UUID for a create. Preserve fields the user did not ask to clear, then re-read the customer.

## Supplier upsert

Tool: `suppliers_po_upsert_supplier`

- Required: stable supplier `id`, non-empty `name`, evidence-backed legal form, and evidence-backed default service category.
- Contact name, phone, email, address, notes, active state, TIN, withholding-tax exemption date, and certificate URL must also come from supplied or verified evidence.
- OsoAhia normalizes and enforces tenant-local TIN uniqueness.

Search first by normalized TIN, phone, email, and name. The operation is a whole-record upsert: preserve existing fields that should not be cleared, reset, or reactivated. Use the existing ID for updates or one stable generated UUID for a create, then re-read the supplier list.

## Supplier-contact upsert

Tool: `suppliers_po_upsert_supplier_contact`

- Required: stable contact `id`, existing `supplier_id`, and non-empty `name`.
- Optional fields are role, phone, email, and `is_primary`.
- Setting a contact primary clears the primary flag from other contacts for that supplier; disclose this effect before confirmation.

The operation is a whole-record upsert. List contacts first, preserve fields that should not be cleared, and re-list after the write.

## Purchase-order draft creation

Tool: `suppliers_po_create_purchase_order_draft`

- Required: stable draft `id`, stockable `channel_id`, PO number, and a line array. Supplier is optional.
- Each line has a positive quantity, integer-minor-unit unit cost, and either verified product identity or a non-empty free-text product name.
- A selected variant must identify its verified parent product.
- OsoAhia checks tenant ownership, active supplier, stockable destination, product/variant availability at that destination, and functional currency.
- OsoAhia derives line totals, subtotal, and total server-side; the MCP caller does not submit authoritative totals.
- The tool always creates status `draft` and cannot receive stock or notify a supplier.

Use one stable UUID. After an uncertain result, search and get the draft before retrying; a repeated UUID cannot create a duplicate order.

## Purchase-order draft edit

Tool: `suppliers_po_edit_purchase_order_draft`

The payload requires the purchase-order `id` plus the complete replacement destination, supplier, PO number, notes, currency, and line array. The tool works only while status is `draft`. Because it replaces the full editable line set, re-read first and carry forward every line the user intends to retain.

## Purchase-order lifecycle actions

- `suppliers_po_submit_purchase_order_for_approval`: owner or manager; exact transition `draft` to `pending_approval`.
- `suppliers_po_place_purchase_order`: owner or manager; exact transition `draft` to `ordered` without approval metadata.
- `suppliers_po_approve_purchase_order`: owner only; exact transition `pending_approval` to `ordered` with server-derived approval identity and time.

Each accepts one exact purchase-order UUID and is retry-safe after the intended transition has persisted. Re-read immediately before the action, verify the order has at least one line, summarize the commitment, get confirmation, run one action only, and re-read afterward. The server rejects advancement of an empty draft. These actions do not receive inventory, send an order, create an AP invoice, or record payment.

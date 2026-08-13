# Write contracts

All three write tools require an explicit user intent, the matching write scope, current server-side role authorization, an enabled module, and permitted location access. The live tool schema is authoritative.

## Product upsert

Tool: `osoahia_upsert_product`

- Required: stable product `id` (UUID) and non-empty `name`.
- `stock_qty` must be `0`; use the stock tool for quantities.
- Prices are integer minor currency units. Cost and retail default to zero; partner price is optional and positive when supplied.
- Currency defaults to `NGN`.
- Inventory valuation is `wac` in this release.
- Base units: `unit`, `piece`, `box`, `pack`, `bag`, `roll`, `sheet`, `metre`, or `square_metre`.
- Other supported fields include location, category, SKU, emoji, trusted image URL, reorder level, active state, inventory tracking, backorder, automatic reorder, units per pack, and optional coverage per base unit.

Reuse the same UUID when retrying the same create. Re-read the product after success.

## Absolute stock reconciliation

Tool: `osoahia_set_stock_quantity`

- Required: existing `product_id`, existing `location_id`, and non-negative integer `target_quantity`.
- Optional `variant_id` must identify an existing variant of that product.
- Reasons: `stock_count`, `damage`, `loss`, `found`, or `correction`.
- Notes are bounded to 500 characters.

The target is absolute, making an identical retry safe. Never derive a target from a product photo or use this tool for a relative increment.

## Expense upsert

Tool: `osoahia_upsert_expense`

- Required: stable expense `id` (UUID), non-empty description, positive integer gross `amount`, and `expense_date` in `YYYY-MM-DD`.
- Optional location and supplier IDs must be resolved from OsoAhia.
- Categories: `rent`, `utilities`, `salaries`, `contractors`, `staff_welfare`, `transport`, `marketing`, `bank_charges`, `office`, `repairs`, `supplies`, `maintenance`, `professional`, or `other`.
- Payment methods: `cash`, `transfer`, or `card`.
- Currency is a three-letter code and defaults to `NGN`.
- VAT is a non-negative integer minor-unit amount and defaults to zero.
- A receipt URL must already be hosted at a trusted location; this release does not upload receipts.

Reuse the same UUID when retrying the same expense. Re-read expenses after success.

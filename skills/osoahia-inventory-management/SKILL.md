---
name: osoahia-inventory-management
description: Inspect and safely update OsoAhia products or stock through role-aware MCP tools. Use to add or edit a product, reconcile an explicit physical stock count, investigate low stock, or prepare a product record from confirmed details. Product writes require an owner; stock reconciliation allows an owner or manager. Writes require explicit intent; this skill is not for estimating stock from photos, archiving products, deleting products, or uploading and generating images.
---

# OsoAhia Inventory Management

Use a read-plan-confirm-write-verify sequence. Product catalog changes and stock movements are separate accounting operations.

## Workflow

1. Call `core_whoami`, `core_list_modules`, and `core_setup_readiness`. A write requires `inventory:write`, the Inventory module, and permitted location access. Product catalog writes require the owner role; stock reconciliation allows an owner or manager.
2. Read the relevant product and stock level. `inventory_get_product` includes accessible active variants even when they do not yet have stock, so resolve exact product, variant, and location IDs from OsoAhia rather than guessing.
3. Present a human-readable before/after summary. Obtain confirmation unless the user already gave an unambiguous instruction with the exact record and target value.
4. For product fields, an owner may use `inventory_upsert_product` with a stable UUID and `stock_qty: 0`. If that owner-only tool is absent, report the role boundary instead of attempting the write.
5. For physical stock, use `inventory_set_stock_quantity` with an absolute non-negative target, location, reason, and useful notes.
6. Re-read the product or stock level and report the durable result. Reuse the same product UUID on retry.

## Safety

- Never estimate stock from a photo, sales history, or partial records.
- Never use product upsert to change stock.
- Prices are integer minor currency units; show the human-readable equivalent during confirmation.
- Do not invent SKU, prices, category, unit, location, tax treatment, or image URL.
- Do not archive, delete, generate images, refine images, or upload images; those tools do not exist.
- If readiness blocks valuation posting, report the missing setup rather than bypassing it.

Read the exact [write contracts](../../references/write-contracts.md) before preparing any mutation.

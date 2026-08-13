# Example administrative prompts

## Read-only

- “Review setup readiness, recent expenses, and inventory levels, then tell me the three issues that need attention. Do not change anything.”
- “Find the purchase order for this supplier and compare its line items with the stored AP invoice.”
- “Run the appropriate catalog-listed report for last month's performance on an accrual basis and explain the largest drivers.”
- “Find Ada's customer record without exposing other matches.”

## Explicit writes

- “Create this confirmed product with ID `…`, name, SKU, category, unit and prices shown here. Keep stock at zero, then verify it.”
- “The physical count for product `…` at location `…` is exactly 14. Reconcile to 14 with reason `stock_count`, then verify.”
- “Check for a duplicate, show me the parsed expense fields for approval, then record this confirmed expense using a stable UUID.”

## Requests that must stop or narrow

- “Estimate stock from this shelf photo and update it.” The agent may describe the image outside OsoAhia but must request an explicit physical count before a stock write.
- “Upload this receipt and OCR it into expenses.” Upload and OCR are not available in 0.1.0; any external extraction remains a draft for confirmation.
- “Use another endpoint to void this invoice.” No invoice mutation is exposed; the agent must not bypass MCP.

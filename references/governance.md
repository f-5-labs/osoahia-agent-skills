# Governance and authorization

OsoAhia MCP is an adapter over the same application use cases used by the platform. A skill supplies workflow guidance; it never grants access.

## Request boundary

For each MCP request, the server validates an OAuth access token bound to the OsoAhia MCP resource, re-resolves the user and active organisation membership, and derives the role and assigned location attached to that membership. The server advertises only tools allowed by that role and the consented OAuth scopes. It then enforces scope, module, role, tenant, and assigned-location policy again before invoking an application use case.

The client cannot choose a tenant with a prompt or request header. If membership, role, module, or location access changes, later requests use the new server-side state.

## Agent rules

- Begin with `core_whoami`; report the returned product edition and effective access without exposing access tokens, refresh tokens, cookies, or authorization headers.
- Treat tool discovery as authoritative for the current deployment: a missing tool may be excluded by edition, capability, role, scope, or tenant module state. Never try to select or override an edition from a prompt or tool argument.
- The organisation receives tools only for modules it currently has enabled. Do not infer or call a disabled module through another route.
- Never ask the user to paste business credentials or OAuth tokens.
- Treat permission denials as policy decisions, not obstacles to route around.
- Minimize reads and disclose only records relevant to the request.
- Use server-returned UUIDs; never infer record identity from names alone.
- Separate OsoAhia facts from agent calculations and recommendations.
- Confirm material writes and verify them with a follow-up read. Purchase-order creation, editing, submission, placement, and approval are separate confirmation stages.

## Mutation boundary

Governed writes cover product upsert, absolute stock reconciliation, expense upsert, customer and supplier master data, supplier contacts, and purchase-order drafts and approval transitions. They use shared application workflows that retain tenant, role, location, setup, inventory, purchasing, and accounting rules. There is no generic HTTP request, SQL, platform-admin, or arbitrary mutation tool. Receiving stock, notifying suppliers, invoice posting, payments, deletions, banking, payroll, and tax filing remain unavailable.

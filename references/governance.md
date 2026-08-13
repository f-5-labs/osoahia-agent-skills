# Governance and authorization

OsoAhia MCP is an adapter over the same application use cases used by the platform. A skill supplies workflow guidance; it never grants access.

## Request boundary

For each MCP request, the server validates an OAuth access token bound to the OsoAhia MCP resource, re-resolves the user and active organisation membership, and derives the role attached to that membership. It then enforces the requested OAuth scope, enabled product module, role policy, and assigned-location policy before invoking an application use case.

The client cannot choose a tenant with a prompt or request header. If membership, role, module, or location access changes, later requests use the new server-side state.

## Agent rules

- Begin with `osoahia_whoami`; do not expose access tokens, refresh tokens, cookies, or authorization headers.
- Never ask the user to paste business credentials or OAuth tokens.
- Treat permission denials as policy decisions, not obstacles to route around.
- Minimize reads and disclose only records relevant to the request.
- Use server-returned UUIDs; never infer record identity from names alone.
- Separate OsoAhia facts from agent calculations and recommendations.
- Confirm material writes and verify them with a follow-up read.

## Mutation boundary

Only product upsert, absolute stock reconciliation, and expense upsert are available. They use application workflows that retain tenant, role, location, setup, inventory, and accounting rules. There is no generic HTTP request, SQL, platform-admin, or arbitrary mutation tool.

# Safe error handling

OsoAhia MCP returns safe error codes without raw database or provider details.

| Error | Meaning | Agent response |
| --- | --- | --- |
| `MCP_SCOPE_REQUIRED` | OAuth consent did not grant the needed scope | Explain which permission is missing; do not seek another endpoint |
| `MCP_ROLE_FORBIDDEN` | Current tenant role cannot perform the operation | State the role boundary and stop |
| `MCP_MODULE_DISABLED` | The organisation does not have the required module enabled | State the module boundary and suggest an authorized settings review |
| `INVALID_INPUT` | Supplied fields do not satisfy the live schema | Correct only with known data; ask when meaning is ambiguous |
| `REQUEST_REJECTED` | A domain or setup rule rejected the request | Present the safe message and relevant readiness action |
| `OPERATION_FAILED` | The server intentionally withheld internal details | Do not guess success; retry only when the operation is idempotent and the user still wants it |

An empty list is not an authorization error. An authorization error is not proof that no data exists.

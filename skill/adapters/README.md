# Host adapters

The portable skill calls the same Joyslip MCP tools on every host.
The server uses stdio and a local SQLite store. Standard output is reserved for protocol messages.

From this checkout, the MCP command is:

```json
{
  "command": "node",
  "args": ["--import", "tsx", "packages/mcp/src/index.ts"],
  "cwd": "/absolute/path/to/joyslip"
}
```

This is a server process description, not a verified host configuration.
Host-specific configuration keys and installation commands must be checked against that host's current documentation.

- OpenClaw: UNVERIFIED on a clean install.
- Hermes Agent: UNVERIFIED on a clean install.
- nanobot: UNVERIFIED on a clean install.

Do not claim registry installation, remote OAuth or directory listing support.
No release tag exists yet. Do not publish an unpinned registry install command.

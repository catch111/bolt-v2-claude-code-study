## Bolt.new V2 Claude Agent Core Logic (Extracted)

This repository contains the core business logic of Bolt.new V2 Claude Code Agent, extracted for research purposes. It includes tool orchestration, MCP server implementation, and proxy forwarding mechanisms. The code exists as compiled single files, primarily consisting of the following three files:

- `claude-code-agent.js`
- `claude-code-proxy.js`
- `bolt-mcp-server.js`

> **Purpose**: Learning/research code structure and implementation patterns. Not a complete standalone application.


### File Overview

- `claude-code-agent.js`
  - **Responsibilities**:
    - **Core Agent Execution Engine**: Launches Claude Code sessions through `claudeCode()` function, calls `query()` to create `agentStream` for streaming processing;
    - **MCP Server Orchestration**: Configures internal MCP servers (`binary_files`, `diagnostics`) and external MCP servers (`bolt-mcp-server.js` via stdio);
    - **Tool Call Hook Management**: Implements `PreToolUse`, `Stop` hooks to control tool usage policies (e.g., disabling edit tools in plan mode, automatic npm install);
    - **Streaming Response Processing**: Converts Claude responses to data stream protocol via `toDataStreamProtocol()`, handles tool call results, usage statistics, error handling.
  - **Highlights**:
    - `createPromptStream()` generator function builds complete prompt streams including files, images, documents;
    - `binary_files` tool for loading binary files to local filesystem;
    - `diagnostics` tool for reading error information when users report issues;
    - Automatic handling of npm dependency installation, build checks, and development workflows.

- `claude-code-proxy.js`
  - **Responsibilities**:
    - **Request Proxy & Tool Orchestration Layer**: Filters tools, replaces descriptions, and validates inputs before forwarding requests to downstream services (Anthropic/AWS Bedrock);
    - **Tool Input Validation**: Uses `zod` to define `TOOLS_INPUT_SCHEMAS`, performs `safeParse` validation on inputs for tools like `Bash/Read/Glob/Grep/Edit/MultiEdit/Write/WebFetch/WebSearch/TodoWrite`;
    - **Tool Call Tracking**: Extracts the most recent tool call and inputs via `findLastToolCall`, `create*InteractionTransformer`;
    - **Streaming Response & Analytics**: Handles streaming response parsing, usage statistics, tool call success/failure event tracking.
  - **Highlights**:
    - `prepareBody()` discards tools by mode (plan mode disables `Edit/Write/TodoWrite` etc.), replaces `Bash/Read/WebSearch` descriptions;
    - Supports both Anthropic and AWS Bedrock routes;
    - Unified tool call result processing and error management.

- `bolt-mcp-server.js`
  - **Responsibilities**:
    - **Supabase MCP Tool Server**: Provides Supabase-related tools for database, project configuration, documentation search, Edge Functions;
    - **MCP Protocol Implementation**: Returns tool definitions via `tools/list` and `tools/call` handlers, receives and executes tool calls;
    - **Parameter Validation & Execution**: Uses `zod` (strict mode) to validate tool inputs, returns results after execution.
  - **Highlights**:
    - Tools defined via `lt({ description, parameters, inject, execute })`, `inject` automatically injects parameters like `project_id`;
    - `mO()` execution wrapper uniformly logs execution ("Executing tool …");
    - Supports read-only mode checks, `execute_sql` results wrapped in security boundaries.


### Tool Inventory & Execution Logic (from `bolt-mcp-server.js`)

Supabase tools grouped by functionality:

- **Database (OO)**:
  - `list_tables(project_id, schemas= ["public"])`: Lists tables (including columns/primary keys/relationships).
  - `list_extensions(project_id)`: Lists extensions.
  - `list_migrations(project_id)`: Lists migrations.
  - `apply_migration(project_id, filename, content)`: Applies migration (DDL). Throws error in read-only mode.
  - `execute_sql(project_id, query)`: Executes raw SQL (read/write determined by read-only config), results wrapped in <untrusted-data-UUID> boundaries.

- **Project Configuration (SO)**:
  - `get_project_url(project_id)`: Gets project API URL.
  - `get_anon_key(project_id)`: Gets anonymous API Key.

- **Documentation Search (PO)**:
  - `search_docs(graphql_query)`: Searches Supabase documentation via GraphQL.

- **Edge Functions (DO)**:
  - `list_edge_functions(project_id)`: Lists deployed Edge functions.
  - `deploy_edge_function(project_id, name, slug, entrypoint_path?, import_map_path?, verify_jwt, files[])`: Deploys Edge function, returns success message (with note that secrets are auto-configured).

**Execution Path (MCP side)**:

1) `tools/list` returns all tools and their JSON Schema input parameters.
2) `tools/call`: Strictly validates request parameters → injects parameters (like `project_id`) → executes `execute` → returns results.
3) `lt()` and `mO()`:
   - `lt()` assembles tools (description/parameters/injection/execution), omits injected fields from parameter schema;
   - `mO()` wraps execution, uniformly logs execution.


### End-to-End Architecture (Overview)

Request → `claude-code-proxy.js` (filter/rewrite tools, validate inputs) → Downstream model services (Anthropic/Bedrock) → `claude-code-agent.js` (session orchestration, MCP integration) → MCP tools (`bolt-mcp-server.js` etc.) execution → Result return & analytics.


### Reading Guide

- First read the responsibilities of the three files in this README, then search for the following key symbols/functions in your editor as needed:
  - `prepareBody`, `TOOLS_INPUT_SCHEMAS`, `findLastToolCall` (proxy & orchestration)
  - `createSdkMcpServer`, `tool`, `canUseTool` (Agent side)
  - `lt`, `mO`, `tools/call` handlers (MCP side)
- Due to large file sizes, recommend using editors with large file/syntax highlighting support and `rg/grep` for assisted searching.


### GitHub Publishing Recommendations

- Recommend clearly stating on the repository homepage: This repository is for learning/research only, contains compiled single files, not a complete runnable application;
- If running is needed, please supplement external dependencies and runtime environment under compliance (e.g., Claude/Bedrock access, MCP service orchestration);
- When referencing or comparing other projects/services, please comply with their licenses and terms of use.


### Disclaimer

This repository content is for learning and research purposes only. Please use this project content in compliance with relevant laws and regulations and third-party licenses. The author is not responsible for any direct or indirect losses arising from this.



import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

// 1. Create the MCP server instance
const server = new McpServer({
  name: "minimal-local-server",
  version: "1.0.0",
});

// 2. Register a simple tool
server.registerTool(
  "add_numbers",
  {
    description: "Adds two numbers together",
    inputSchema: {
      a: z.number().describe("First number"),
      b: z.number().describe("Second number"),
    },
  },
  async ({ a, b }) => {
    return {
      content: [{ type: "text", text: String(a + b) }],
    };
  }
);

// 3. Connect over standard input/output (stdio)
const transport = new StdioServerTransport();
await server.connect(transport);
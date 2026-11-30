import { McpServer, type CallToolResult } from "@modelcontextprotocol/server";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { z } from "zod";
import { DeckSchema, DeckSummarySchema } from "./schemas.js";

const apiUrl = (process.env.DECKDEN_API_URL ?? "").replace(/\/+$/, "");
const token = process.env.DECKDEN_TOKEN ?? "";

function isAllowedApiUrl(value: string) {
  try {
    const url = new URL(value);
    const isLocal = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
    return url.protocol === "https:" || (url.protocol === "http:" && isLocal);
  } catch {
    return false;
  }
}

if (!isAllowedApiUrl(apiUrl)) {
  console.error("DeckDen MCP server can't start. Set DECKDEN_API_URL to an https:// address (http:// only for localhost).");
  process.exit(1);
}

if (!/^dd_pat_[A-Za-z0-9_-]+$/.test(token)) {
  console.error("DeckDen MCP server can't start. Set DECKDEN_TOKEN to the dd_pat_ token from your account page.");
  process.exit(1);
}

class DeckDenError extends Error {}

async function readFromDeckDen<T>(path: string, schema: z.ZodType<T>): Promise<T> {
  const response = await fetch(apiUrl + path, {
    headers: { Authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(10_000),
  });

  if (response.status === 401) {
    throw new DeckDenError("DeckDen didn't accept the token. Create a new one on your account page.");
  }
  if (response.status === 404) {
    throw new DeckDenError("Deck not found.");
  }
  if (!response.ok) {
    throw new DeckDenError("DeckDen is having trouble. Try again shortly.");
  }

  return schema.parse(await response.json());
}

async function runTool(work: () => Promise<unknown>): Promise<CallToolResult> {
  try {
    const data = await work();
    return { content: [{ type: "text", text: JSON.stringify(data) }] };
  } catch (error) {
    const message = error instanceof DeckDenError ? error.message : "Couldn't read from DeckDen. Try again shortly.";
    return { content: [{ type: "text", text: message }], isError: true };
  }
}

function createServer() {
  const server = new McpServer({ name: "deckden", version: "1.0.0" });

  server.registerTool(
    "list_my_decks",
    {
      title: "List my decks",
      description:
        "Lists the signed-in user's DeckDen decks: id, name, game, format, play style, description, whether it is public, and how many cards it has. Use the id with get_deck to see a deck's cards.",
      inputSchema: z.object({}),
      annotations: { readOnlyHint: true },
    },
    () => runTool(() => readFromDeckDen("/me/decks", z.array(DeckSummarySchema))),
  );

  server.registerTool(
    "get_deck",
    {
      title: "Get a deck",
      description:
        "Gets one of the signed-in user's decks, including every card in it (name, card id, quantity, category and notes). Get the deck_id from list_my_decks.",
      inputSchema: z.object({
        deck_id: z.int().positive().describe("The deck's id, as returned by list_my_decks."),
      }),
      annotations: { readOnlyHint: true },
    },
    ({ deck_id }) => runTool(() => readFromDeckDen(`/me/decks/${deck_id}`, DeckSchema)),
  );

  return server;
}

serveStdio(createServer);

import Link from "next/link";
import { Icon } from "../icons";
import { ChatDemo } from "./chat-demo";
import { Tile, TileText } from "./tile";

const MCP_GUIDE = "https://github.com/rajan-daniel/deckDen/blob/main/mcp-server/README.md";

export function AiTile() {
  return (
    <Tile className="lg:col-span-2">
      <div id="ai" className="grid scroll-mt-24 items-center gap-8 md:grid-cols-[1fr_1.1fr]">
        <div>
          <TileText
            eyebrow="04 · AI assistants"
            title="Bring your decks to your AI assistant"
            body="Connect Claude Desktop to the DeckDen MCP server on your own computer, then ask about your decks in plain words with a read-only token."
          />
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <Link href="/account" className="btn-primary btn-sm">
              Create an access token
            </Link>
            <a href={MCP_GUIDE} target="_blank" rel="noopener noreferrer" className="btn-ghost btn-sm">
              Setup guide
              <Icon name="arrow" className="h-3 w-3 -rotate-45" strokeWidth={2.5} />
            </a>
          </div>
        </div>
        <ChatDemo />
      </div>
    </Tile>
  );
}

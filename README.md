# 🃏 DeckDen

Source code for [DeckDen](https://deck-den.vercel.app/), a web application for trading card game players to build, track, and share decklists across multiple trading card games in one platform.

> "Yo, check my Pokemon deck on DeckDen" — that's the whole idea. One link, one username, players' whole collection of decks across every game they play.

DeckDen is built on a Next.js and React frontend styled with Tailwind CSS and hosted on Vercel, with a Python FastAPI backend and PostgreSQL database hosted on Render.

## 🚀 Features

* 🎴 Build and save Yu-Gi-Oh! and Pokémon decklists (Union Arena is paused for now)
* 🔐 Secure authentication — hashed passwords, JWT sessions
* 🔑 Passkeys (WebAuthn) — sign in with your device's fingerprint, face, or PIN alongside password login, and add or remove passkeys from your account page
* 🤖 AI assistant access tokens — create a read-only token on your account page to let an AI assistant read your decks, and disconnect it any time

---

## 🔌 Logical Topology
```mermaid
flowchart LR
  subgraph device["User device"]
    browser["Web browser<br/>React client, JWT in localStorage"]
    passkey["Device passkey<br/>fingerprint, face or PIN"]
    claude["Claude Desktop<br/>MCP client + LLM"]
    mcp["DeckDen MCP server<br/>Node, TypeScript<br/>list_my_decks, get_deck"]
    browser <-->|"WebAuthn"| passkey
    claude <-->|"stdio, JSON-RPC"| mcp
  end

  subgraph vercel["Vercel"]
    next["Next.js frontend"]
  end

  subgraph render["Render"]
    api["FastAPI backend<br/>auth, decks, passkeys,<br/>assistant tokens, password reset"]
    db[("PostgreSQL")]
    api <-->|"SQL"| db
  end

  subgraph external["Third parties"]
    ygo["YGOPRODeck API<br/>Yu-Gi-Oh! card search"]
    ygoimg["YGOPRODeck images<br/>card art"]
    tcgdex["TCGdex API<br/>Pokémon card search and art"]
    resend["Resend<br/>email"]
  end

  browser -->|"load app"| next
  browser -->|"REST + session JWT"| api
  browser -->|"card search"| ygo
  browser -->|"card images"| ygoimg
  browser -->|"card search and images"| tcgdex
  mcp -->|"GET /me/decks, /me/decks/{id}<br/>Bearer dd_pat_ token"| api
  api -->|"password reset emails"| resend

  classDef ai fill:#ede9fe,stroke:#7c3aed,color:#111
  classDef data fill:#fef3c7,stroke:#d97706,color:#111
  classDef ext fill:#e5e7eb,stroke:#6b7280,color:#111
  class claude,mcp ai
  class db data
  class ygo,ygoimg,tcgdex,resend ext
```

<details>
  <summary>
   🛠️ Development Timeline
  </summary>

### 📅 7/27/2026

* Scaffolded the Next.js frontend and FastAPI backend, with JWT auth and the full deck loop: create, edit, delete and browse decks.

---

### 📅 7/28/2026

* Added live card search for Yu-Gi-Oh! and Pokémon. Started Union Arena, which has no public API, so it needed a card database of my own.

---

### 📅 8/17/2026

* Added password reset, account deletion, and the About, Privacy and Terms pages.

---

### 📅 8/19/2026

* Built a Union Arena scraper and imported 6,343 cards from 46 sets.

---

### 📅 8/21/2026

* First deploy: Railway for the backend and Postgres, Vercel for the frontend.

---

### 📅 8/24/2026

* Added backend and frontend tests. The first run caught a timezone bug in password reset expiry.

---

### 📅 9/2/2026

* Added GitHub Actions CI that runs the tests on every pull request.

---

### 📅 9/21/2026

* Railway's free credits ran out and took the backend down, so I moved the backend and Postgres to Render.

---

### 📅 9/22/2026

* Added passkey (WebAuthn) registration. Passkeys sit next to password login, not in place of it.

---

### 📅 10/13/2026

* Finished passkeys: login, managing them on the account page, and a Sign in with a passkey button next to the password form.

---

### 📅 10/15/2026

* Added read-only access tokens so an AI assistant can read a player's decks.
* Paused Pokémon because card lookups were too slow on the free-tier backend.

---

### 📅 10/23/2026

* Built the MCP server with two read-only tools, `list_my_decks` and `get_deck`, so Claude Desktop can read a player's decks.

---

### 📅 11/30/2026

* Cut the codebase from about 13,100 lines to 4,800 and the tests from 384 to 14, so I can explain everything that is left.

---

### 📅 12/2/2026

* Redesigned the frontend with new fonts and a cleaner look, and kept the crimson brush streak.
* Rebuilt the deck page and added a deck builder, with each game's rules in their own files.

</details>

---

## 🌐 Live Preview

https://github.com/user-attachments/assets/5f4183e6-fe31-44fa-85c5-409be35bed2b

View the live project here:

https://deck-den.vercel.app

---

## 📄 License

MIT License — Copyright © 2026 Rajan Daniel

Free to use, modify, and distribute. See [LICENSE](LICENSE) for the full text.

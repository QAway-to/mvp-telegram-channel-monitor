# mvp-telegram-channel-monitor

> Telegram channel monitor — tracks messages across multiple channels against configurable rules (keywords, regex, semantic search) and surfaces matches in a filterable UI.

A Next.js application that simulates a Telegram monitoring backend. Users add channels, define match rules, and browse filtered results. Designed to connect to a real Telegram Bot API or MTProto client with minimal changes.

## Features

- **Channel management** — add, remove, enable/disable channels individually
- **Rule engine** — three match strategies per rule: keyword, regular expression, semantic similarity
- **Match feed** — filterable list of matched messages with source, timestamp, and rule label
- **Statistics panel** — total matches, active channels, and rule hit rates
- **Telegram integration hooks** — bot token env var wired, notification delivery ready

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js (Pages Router) |
| Styling | Tailwind CSS |
| State | React hooks |
| Integration | Telegram Bot API (configurable) |
| Deployment | Vercel |

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev   # http://localhost:3000
```

### Environment Variables

| Variable | Description |
|----------|-------------|
| `TELEGRAM_BOT_TOKEN` | Bot token for receiving channel updates |

## License

MIT

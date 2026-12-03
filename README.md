# MAHYAR SOCIAL — Starter v1.0

A Persian RTL multi-business management dashboard starter with:
- Multiple business profiles and independent AI instructions
- Per-channel content preferences and publishing mode settings
- Content draft storage
- Website registry (connect existing sites)
- SEO Autopilot workflow checklist
- AI provider selector for OpenAI and Anthropic Claude
- Server-side API integration skeleton (API keys stay in `.env`)
- Local JSON backup and restore

## Run locally

Requirements: Node.js 18 or newer.

```bash
npm install
cp .env.example .env
# Add your API key(s) to .env
npm start
```

Open: http://localhost:3000

## API endpoints

- `GET /api/health`
- `GET /api/ai/status`
- `POST /api/ai/chat` with `{ "provider": "openai" | "anthropic", "prompt": "...", "system": "..." }`

## Important implementation status

This is a working starter foundation, not a fully deployed production platform.

Already working:
- Responsive Persian dashboard
- Business switching and local business profiles
- Per-channel content type and publishing-mode settings
- Draft creation and local storage
- Website records
- Per-business AI configuration
- Server-side request routing to OpenAI or Anthropic when valid API keys are configured
- JSON export/import

Not yet implemented:
- User login, permissions, multi-user access and secure tenant isolation
- Persistent cloud database and backups
- Actual social network publishing/inbox integrations
- Website builder and automatic CMS integrations
- Real uptime monitoring, alerts and recovery automation
- Google Search Console / Analytics integrations and real SEO crawling
- AI usage metering, quotas and cost reports
- Production security hardening, rate limiting, audit logs and deployment pipeline

## Security

Never put API keys in `public/`, frontend JavaScript, or a public GitHub repository. Keep them in server environment variables. Before public production use, add authentication, authorization, rate limiting, validation, encrypted secrets management, logging and tenant isolation.

## GitHub Pages

The dashboard files can be hosted as static files, but the AI API, secret keys, social publishing, website monitoring and cloud database cannot run on GitHub Pages alone. Deploy the Node server to a backend host and configure the frontend/API domain or reverse proxy. Do not publish `.env`.

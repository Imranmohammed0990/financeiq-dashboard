# FinanceIQ — AI-Powered Fintech Dashboard

> A full-stack React + TypeScript banking dashboard with an integrated Claude AI assistant, OAuth2-style auth flow, real-time charts, and WCAG 2.1 AA accessibility compliance.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit-185FA5?style=flat)](https://financeiq.vercel.app)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React_18-20232A?style=flat&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)](https://vitejs.dev/)

---

## Features

- **Auth flow** — Email + OAuth2-style login (Google/GitHub SSO simulation), JWT session display
- **Dashboard** — Account balance cards, income vs expense bar chart (Recharts), real-time stats
- **Accounts** — Multi-account view (Checking, Savings, Investment) with balance and APY
- **Transactions** — Full transaction history with categories and filtering
- **AI Assistant** — Conversational financial advisor powered by the Anthropic Claude API
- **Settings** — Auth0 + TOTP 2FA display, OAuth2 JWT session info, WCAG mode toggle
- **Accessibility** — WCAG 2.1 AA compliant, ARIA labels, keyboard navigation, screen reader support

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend framework | React 18 + TypeScript |
| Build tool | Vite 5 |
| Charts | Recharts |
| AI | Anthropic Claude API (claude-sonnet-4) |
| Auth | OAuth2 / JWT simulation (Auth0-ready) |
| Testing | Vitest + React Testing Library |
| Deployment | Vercel |

---

## Getting Started

```bash
# Clone the repo
git clone https://github.com/Imranmohammed0990/financeiq-dashboard.git
cd financeiq-dashboard

# Install dependencies
npm install

# Start dev server
npm run dev
```

The app runs at `http://localhost:5173`. Any credentials work on the login screen — it's a demo.

---

## Project Structure

```
src/
├── components/
│   ├── Login.tsx          # OAuth2-style auth flow
│   ├── Sidebar.tsx        # Navigation with active state
│   ├── Dashboard.tsx      # Stats + Recharts + transaction summary
│   ├── Accounts.tsx       # Multi-account cards
│   ├── Transactions.tsx   # Full transaction history
│   ├── AIAssistant.tsx    # Claude API chat interface
│   └── Settings.tsx       # Auth + accessibility settings
├── hooks/
│   └── useClaudeChat.ts   # Claude API hook with conversation history
├── test/
│   └── AIAssistant.test.tsx
├── data.ts                # Mock financial data
├── types.ts               # TypeScript interfaces
└── App.tsx                # Root with auth + routing state
```

---

## Running Tests

```bash
npm test
```

Tests cover component rendering, accessibility, and hook behavior using Vitest + React Testing Library.

---

## Deployment (Vercel)

```bash
npm run build
# then push to GitHub — Vercel auto-deploys on every push
```

---

## Key Engineering Decisions

- **Custom `useClaudeChat` hook** — encapsulates conversation history and loading state, keeping components clean
- **TypeScript strict mode** — all props, state, and API responses fully typed
- **WCAG 2.1 AA** — `aria-live`, `aria-label`, semantic HTML, keyboard nav throughout
- **No external auth library needed** — demonstrates understanding of OAuth2/JWT concepts directly in code

---

## About

Built by **Imran Mohammed** — Senior Software Engineer with 10+ years of experience in React, TypeScript, and enterprise fintech applications at First Citizens Bank and Wells Fargo.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=flat&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/imran-m-6930691a6/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat&logo=github&logoColor=white)](https://github.com/Imranmohammed0990)

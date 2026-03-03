
# 📈 Real‑Time Trading Dashboard  
_A full‑stack, real‑time trading application with authentication, alerts, charts, WebSockets, mobile‑responsive UI, Docker, and CI/CD._

---

## 🚀 Features

### Real‑Time Market Data
- Live streaming prices using WebSocket
- Mock market feed for **AAPL**, **TSLA**, **BTC‑USD**
- Flash animation on price movements (green/red)

### Interactive Charts
- Recharts line charts with dynamic updates
- Multi‑chart grid view (view multiple symbols at once)
- Responsive charts for mobile/tablet

### User Authentication (JWT)
- Login via secure JWT‑based system  
- Protected REST routes  
- Protected WebSocket connections  
- Logout support

### Price Alerts System
- Create alerts (above/below threshold)
- Alerts evaluated on backend every tick
- Instant push through WebSocket
- Toast notification on frontend

### Order Book + Trades (Mock)
- Live‑updating order book & trade panel
- Scrollable on mobile
- Fake data to demonstrate UI behavior

### Responsive UI + Dark/Light Themes
- Sidebar collapses to top bar on mobile
- Theme toggle (dark/light mode)
- Adaptive typography, spacing, grid layout

### Animated Sparklines
- Tiny live charts in sidebar
- Updated in real time

### CI/CD
- GitHub Actions:
  - Build & test backend  
  - Build & test frontend  
  - Publish Docker images to GHCR  
  - Deploy frontend to GitHub Pages (optional)  
  - Deploy to a VM via SSH + Docker Compose (optional)

### Dockerized
- Backend container  
- Frontend container  
- Shared network  
- Works in localhost or production

---

## 🏗️ Architecture Overview

```
                         ┌───────────────────────────┐
                         │        Frontend (Vite)     │
                         │  React + TS + Recharts     │
                         │  ├─ LiveChart              │
                         │  ├─ Multi‑chart grid       │
                         │  ├─ TickerList             │
                         │  ├─ OrderBookPanel         │
                         │  ├─ Alerts + Toasts        │
                         │  └─ Auth (JWT)             │
                         └───────────────▲───────────┘
                                         │ REST /auth /tickers /history /alerts
                                         │ WS: ws://host:4000/?token=JWT
                         ┌───────────────┴───────────┐
                         │        Backend (Node)       │
                         │ Express + TS + JWT + WS     │
                         │  ├─ Mock Market Feed        │
                         │  ├─ Price Alerts Engine     │
                         │  ├─ Protected API Routes    │
                         │  ├─ WebSocket broadcaster   │
                         │  └─ Validated JWT sessions  │
                         └─────────────────────────────┘
```

---

## 📁 Folder Structure

```
trading-dashboard/
├── backend/
│   ├── src/
│   │   ├── server.ts
│   │   ├── websocket.ts
│   │   ├── marketData.ts
│   │   ├── alerts.ts
│   │   ├── middleware/auth.ts
│   │   ├── routes/
│   │   │   ├── auth.ts
│   │   │   ├── tickers.ts
│   │   │   ├── history.ts
│   │   │   └── alerts.ts
│   │   └── types/PriceUpdate.ts
│   ├── package.json
│   ├── Dockerfile
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── api.ts
│   │   ├── ThemeContext.tsx
│   │   ├── main.tsx
│   │   ├── styles.css
│   │   ├── pages/Login.tsx
│   │   ├── components/
│   │   │   ├── LiveChart.tsx
│   │   │   ├── TickerList.tsx
│   │   │   ├── ThemeToggle.tsx
│   │   │   ├── NewAlert.tsx
│   │   │   ├── AlertToast.tsx
│   │   │   ├── OrderBookPanel.tsx
│   │   │   └── Sparkline.tsx
│   ├── vite.config.mts
│   ├── vitest.config.mts
│   ├── package.json
│   ├── Dockerfile
│   └── tsconfig.json
│
└── docker-compose.yml
```

---

## 🔑 Authentication (JWT)

### Login:  
**POST** `/auth/login`

Response:
```json
{
  "token": "jwt123...",
  "user": { "email": "demo@demo.com", "name": "Demo User" }
}
```

### Storage:  
Token stored in `localStorage`.

### Frontend:  
All protected REST calls include headers:
```ts
{ Authorization: `Bearer ${token}` }
```

### WebSocket connection:
```
ws://localhost:4000/?token=JWT
```

Backend validates token before upgrading the connection.

---

## 🔔 Price Alert System

### User creates alert:
```ts
{ symbol: "AAPL", condition: "above", value: 185 }
```

### Backend logic:  
Every price tick → evaluate all user alerts. If triggered → push:
```json
{
  "type": "alert",
  "user": "demo@demo.com",
  "symbol": "AAPL",
  "price": 185.4,
  "condition": "above",
  "target": 185,
  "ts": 1719999999999
}
```

### Frontend:  
Receives the alert, shows toast for ~4 seconds.

---

## 📈 Real‑Time Live Chart

- **Recharts** + `ResponsiveContainer`
- WebSocket subscription per chart
- Maintains a sliding window of last **50** points
- Flash effect:
  - Price ↑ → green flash  
  - Price ↓ → red flash

---

## 🖥️ Responsive / Mobile UI

- Sidebar collapses to a top bar or toggled menu
- Multi‑chart grid → single column on small screens
- Chart height adapts (e.g., ~300px on mobile)
- Sparklines simplified in mobile view
- Touch‑friendly controls

**Dark/Light themes** with CSS variables for instant switching.

---

## 🐳 Docker Setup

### Start everything:
```bash
docker-compose up --build
```
**Frontend** → http://localhost:3000  
**Backend** → http://localhost:4000

> In Docker, remember that the browser talks to the **host** mapped ports. The frontend’s build must use `VITE_BACKEND_URL=http://localhost:4000` so the client (browser) can reach the backend.

---

## 🔧 Development Setup

### Backend
```bash
cd backend
npm install
npm run dev            # or: npm run build && npm start
```
Runs at: **http://localhost:4000**

### Frontend
```bash
cd frontend
npm install
cp .env.example .env   # ensure VITE_BACKEND_URL=http://localhost:4000
npm run dev
```
Runs at: **http://localhost:3000**

**Helpful tips**
- When `.env`, `vite.config.mts`, or `tsconfig.json` changes → restart Vite
- If tokens stop working after backend restart, re‑login (JWT fix already included, but re-login helps if you changed secrets)

---

## 🧪 Testing

### Frontend (Vitest + RTL)
```bash
cd frontend
npm test
```
Covers:
- Chart rendering and WS message handling (mocks)
- Alert UI
- Login flow
- Component interactions

### Backend (Jest or manual)
- Unit testing for pure functions (e.g., marketData helpers)
- Integration: use supertest or a simple WS client to validate flows (optional)

---

## ⚙️ GitHub Actions CI/CD

Workflows under `.github/workflows/`:

### `ci.yml`
- Run on PRs and pushes  
- Backend: install, typecheck/build, test  
- Frontend: install, test (Vitest), build (Vite)

### `docker-publish.yml`
- Build and push Docker images for **backend** and **frontend** to **GHCR**  
- Tags: `latest`, short SHA, or semver tags (e.g., `v1.0.0`)
- Frontend build can inject `VITE_BACKEND_URL` via repo variables

### `pages-frontend.yml` (optional)
- Build frontend and deploy static build to GitHub Pages  
- Requires `PAGES_BACKEND_URL` repository variable

### `deploy-vm.yml` (optional)
- SSH into a server, `docker compose pull`, `up -d`  
- Requires secrets: `SSH_HOST`, `SSH_USER`, `SSH_KEY`

---

## 🔧 Environment Variables

### Frontend (`.env`)
```
VITE_BACKEND_URL=http://localhost:4000
```
Vite **embeds** `VITE_*` at build time.

### Backend
```
NODE_ENV=development
JWT_SECRET="dev-only-secret"
```
(Use a real secret via `process.env` for production.)

---

## 🛠️ Technologies Used

**Frontend**
- React 18 + TypeScript
- Vite
- Recharts
- Vitest + React Testing Library
- CSS variables + responsive layout
- WebSocket API

**Backend**
- Node.js + Express
- TypeScript
- WebSocket (`ws`)
- JWT Authentication
- EventEmitter for feed + alerts
- Docker

**DevOps**
- Docker & Docker Compose
- GitHub Actions CI/CD

---

## 🔚 Logout Flow

```ts
localStorage.removeItem("token");
window.location.reload();
```
Root detects no token → presents the Login screen.

---

## ❤️ Credits

Built with React, Vite, Recharts, Express, WS, JWT, Vitest, Docker — and lots of ☕.

---

## 🎉 Final Notes

This project demonstrates a realistic trading dashboard architecture: streaming, UI responsiveness, authentication, alerting, and DevOps. 


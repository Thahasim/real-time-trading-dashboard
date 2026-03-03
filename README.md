
# 📈 Real‑Time Trading Dashboard  
_A full‑stack, real‑time trading application with authentication, alerts, charts, WebSockets, mobile‑responsive UI, Docker, and CI/CD._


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
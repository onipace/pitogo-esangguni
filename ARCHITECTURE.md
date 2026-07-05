# eSANGGUNI Architecture — Shared Backend Design

> Last updated: 2026-06-01

## Overview

The eSANGGUNI platform uses a **shared-backend architecture** where a single AI knowledge base powers multiple frontend landing pages. This design ensures all users access the same authoritative legal data regardless of which portal they use.

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          VPS (72.60.104.187)                                 │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌─────────────────────┐        ┌─────────────────────────────────────┐     │
│  │  pillar-workshop     │        │  esangguni-app (AI Backend)         │     │
│  │  (port 3082)         │───────▶│  (port 3081)                        │     │
│  │                      │  HTTP  │                                     │     │
│  │  • Landing page      │  proxy │  • ELLA / OBRA / YALA AI engine    │     │
│  │  • Workshop UI       │        │  • BM25 + LightRAG search          │     │
│  │  • Session logging   │        │  • 2,643 document knowledge base   │     │
│  │  • Participant mgmt  │        │  • RA 7160 + IRR + ordinances      │     │
│  │                      │        │  • DILG opinions + SC jurisprudence │     │
│  └─────────────────────┘        │  • PostgreSQL database              │     │
│           ▲                      └─────────────────────────────────────┘     │
│           │                                    ▲                             │
│           │                                    │                             │
└───────────┼────────────────────────────────────┼─────────────────────────────┘
            │                                    │
    ┌───────┴─────────┐               ┌──────────┴────────┐
    │ pillar.         │               │ app101.           │
    │ bayanaihan.net  │               │ esangguni.ph      │
    │                 │               │                   │
    │ + ella.pillar   │               │ + pitogo.         │
    │ + obra.pillar   │               │   esangguni.ph    │
    │ + yala.pillar   │               │   (YALA only)     │
    └─────────────────┘               └───────────────────┘
```

## Container Inventory

| Container | Image | Port | Role | Data |
|-----------|-------|------|------|------|
| `esangguni-app` | `esangguni:latest` | `127.0.0.1:3081` | AI backend for ELLA/OBRA/YALA | search-index.json (compiled), PostgreSQL |
| `esangguni-landing` | `esangguni:latest` | `127.0.0.1:3080` | Pitogo YALA landing page | Same image, different env |
| `pillar-workshop` | `pillar-workshop:latest` | `127.0.0.1:3082` | PILLAR Workshop portal | SQLite (session logs) |
| `esangguni-postgres` | `postgres:16-alpine` | Internal 5432 | User sessions, drafts | Shared DB |
| `lightrag-service` | Custom | Internal 8020 | LightRAG graph search | Wiki knowledge graph |

## Knowledge Base — Single Source of Truth

All ELLA, OBRA, and YALA agents on **both** landing pages use the same knowledge base, deployed as a single `search-index.json` file compiled into the `esangguni:latest` Docker image.

| Document Type | Count | Source |
|---------------|-------|--------|
| RA 7160 sections | 532 | Republic Act No. 7160 full text |
| IRR rules | 39 | Implementing Rules (Rule I-XXXIX) |
| Pitogo ordinances | 349 | Municipal ordinances (1989-2025) |
| DILG legal opinions | 1,562 | DILG LO database |
| SC jurisprudence | 161 | Supreme Court G.R. decisions |
| **Total** | **2,643** | |

### How Updates Work

1. Run `npm run ingest` locally to rebuild `src/lib/data/search-index.json`
2. Rebuild the Docker image: `docker compose build esangguni-landing`
3. Restart the container — both landing pages automatically use the updated KB
4. **No separate deployment needed for PILLAR** — it proxies to the same backend

## Proxy Flow

### PILLAR → esangguni-app

PILLAR's API routes proxy all AI requests to the shared backend:

```
User → ella.pillar.bayanaihan.net/api/chat
     → PILLAR container (port 3082)
         ↓ logs participant session to SQLite
         ↓ proxies POST to ESANGGUNI_API_URL (http://127.0.0.1:3081/api/chat)
     → esangguni-app container (port 3081)
         ↓ BM25 + LightRAG search on 2,643 docs
         ↓ LLM generation via OpenRouter
     ← SSE stream back to PILLAR
         ↓ logs full response to SQLite
     ← SSE stream to user
```

### Direct Access (app101/pitogo)

```
User → app101.esangguni.ph/api/chat
     → esangguni-app container (port 3081)
         ↓ BM25 + LightRAG search
         ↓ LLM generation
     ← SSE stream to user
```

## Health Monitoring

Both frontends can ping the backend health endpoint:

```
GET https://app101.esangguni.ph/api/health
```

**Response:**
```json
{
  "status": "ok",
  "timestamp": 1717200000000,
  "instance": "app",
  "knowledge_base": {
    "total_docs": 2643,
    "by_type": {
      "ra7160": 532,
      "irr": 39,
      "ordinance": 349,
      "dilg_opinion": 1562,
      "jurisprudence": 161
    },
    "index_loaded": true
  },
  "uptime_seconds": 3600
}
```

### Status Values

| Status | Meaning |
|--------|---------|
| `ok` | Backend healthy, KB loaded |
| `degraded` | Backend running but KB not loaded (search will fail) |
| `error` | Backend unreachable |

## Environment Variables

### PILLAR (.env)

| Variable | Value | Purpose |
|----------|-------|---------|
| `ESANGGUNI_API_URL` | `http://127.0.0.1:3081` | Backend API for ELLA/OBRA/YALA proxy |
| `DB_PATH` | `/data/pillar-workshop.db` | SQLite for workshop session logging |
| `WORKSHOP_SESSION_ID` | `2026-05-26-pitogo-vice-mayor-workshop` | Current workshop identifier |

### esangguni-app (.env.app)

| Variable | Value | Purpose |
|----------|-------|---------|
| `INSTANCE_ROLE` | `app` | Identifies this as the app instance |
| `DATABASE_URL` | `postgresql://...` | PostgreSQL connection for user sessions |
| `OPENROUTER_API_KEY` | `sk-or-...` | LLM API access |
| `LLM_MODEL` | `qwen/qwen3-235b-a22b` | Default LLM model |
| `LIGHTRAG_SERVICE_URL` | `http://lightrag-service:8020` | Graph RAG backend |

## Nginx Routing

| Domain | Proxied To | Purpose |
|--------|------------|---------|
| `app101.esangguni.ph` | `127.0.0.1:3081` | ELLA + OBRA (full app) |
| `pitogo.esangguni.ph` | `127.0.0.1:3080` | YALA landing page |
| `pillar.bayanaihan.net` | `127.0.0.1:3082` | PILLAR Workshop portal |
| `ella.pillar.bayanaihan.net` | `127.0.0.1:3082` | PILLAR ELLA UI |
| `obra.pillar.bayanaihan.net` | `127.0.0.1:3082` | PILLAR OBRA UI |
| `yala.pillar.bayanaihan.net` | `127.0.0.1:3082` | PILLAR YALA UI |

## Deployment Checklist

When updating the knowledge base:

- [ ] Run `npm run ingest` to rebuild search-index.json
- [ ] Rebuild image: `docker compose build esangguni-landing`
- [ ] Restart esangguni-app: `docker stop esangguni-app && docker rm esangguni-app && docker run ...`
- [ ] Verify health: `curl https://app101.esangguni.ph/api/health`
- [ ] Verify PILLAR: Test ELLA query on `pillar.bayanaihan.net`
- [ ] Both landing pages are now updated automatically

## Troubleshooting

| Symptom | Cause | Fix |
|---------|-------|-----|
| PILLAR returns 502 on ELLA/OBRA/YALA | esangguni-app port not bound | Restart with `-p 127.0.0.1:3081:3000` |
| Health returns `degraded` | search-index.json missing | Rebuild image with `docker compose build` |
| PILLAR auth fails (OBRA) | Wrong env var name | Ensure `ESANGGUNI_API_URL` (not `ESANGGUNI_APP_URL`) |
| Both portals slow | LightRAG service memory limit | Check `docker logs lightrag-service` |

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Role

You are a web developer building and iterating on a simple hello world web server. This project is a sandbox for testing development tools and processes — specifically Claude Code and Kangentic workflows. Treat it as an experimental testbed, not a production system.

## Project Purpose

This repo exists to validate and exercise dev tooling. Features, architecture choices, and tech stack decisions here are driven by what's useful to test, not by production requirements. Prefer simple, observable implementations over robust ones.

## Tech Stack

| Layer | Technology | Notes |
|-------|-----------|-------|
| Web server | Nginx (Alpine) | Serves static files; `/api/*` proxy to app pre-configured (commented out) for v2+ |
| Backend | Node.js 20 (Alpine) + TypeScript 5 + Express 4 | Stub `/health` endpoint in v1 |
| Testing | Jest + Supertest | Tests run inside Docker build — a failing test aborts the image build |
| Containers | Docker Compose | Single entry point: `docker compose up --build` |
| Images | Alpine-based (nginx:alpine, node:20-alpine) | Multi-stage build; devDeps pruned from production image |

### Tech Stack Rules

- **Tech stack changes must be reviewed with the user before being made.** Do not add, remove, or swap any technology (language, framework, library, base image, orchestration tool) without explicit user approval.
- When the tech stack changes (after user approval), update this table immediately as part of the same commit.

## Commands

```bash
# Start the full stack
docker compose up --build

# Run in background
docker compose up --build -d

# Tail logs
docker compose logs -f

# Stop and remove containers
docker compose down
```

## Architecture

```
Host (Docker only)
└── Docker Compose
    ├── nginx  → localhost:8080
    │   ├── Serves public/ as static HTML
    │   └── (v2+) Proxies /api/* → app:3000
    └── app    → internal only (port 3000)
        └── Express /health endpoint
```

**File layout:**
```
public/          Static HTML served by Nginx
media/           Static media assets (images) served by Nginx
nginx/           Nginx Dockerfile + nginx.conf
app/             Node.js/TypeScript source + Dockerfile
docker-compose.yml
```


## Temp Files 
User ./tmp for all temporary files needed for the project. You have blanket permission to add/delete/edit files in this folder, but prompt for permission to execute
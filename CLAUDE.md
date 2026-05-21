@AGENTS.md

# Project: nextjs-docker-starter

A minimal Next.js 16 + Docker development starter built on WSL2/Ubuntu. The primary dev workflow is Docker-based.

## Running the project

```bash
docker compose up --build   # preferred — builds and starts with hot-reload
npm run dev                 # local alternative (requires Node 20.9+)
```

App is served at http://localhost:3000.

## Key files

- `app/page.tsx` — homepage (project info page)
- `app/layout.tsx` — root layout and page metadata
- `Dockerfile` — uses `node:20.19-alpine`, runs as non-root `node` user
- `docker-compose.yml` — mounts project dir for hot-reload; `node_modules` kept in named volume `nm_cache`
- `.dockerignore` — excludes `node_modules`, `.next`, `.git` from build context

## Docker notes

- Files in this repo can become root-owned after a Docker run. Fix with:
  ```bash
  sudo chown -R $USER:$USER .
  ```
- The `nm_cache` named volume holds the container's `node_modules` separately from the host, so host and container installs don't collide.
- Hot-reload (Turbopack) works natively in WSL2/Linux Docker via inotify — no polling config needed.

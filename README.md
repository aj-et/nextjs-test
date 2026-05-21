# Next.js Docker Starter

A minimal development starter using **Next.js 16**, **React 19**, **Tailwind CSS v4**, and **Docker** — built for WSL2 on Ubuntu.

## Stack

- [Next.js 16](https://nextjs.org) — App Router, Turbopack by default
- [React 19](https://react.dev)
- [TypeScript 5](https://www.typescriptlang.org)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Docker](https://www.docker.com) + Docker Compose

## Prerequisites

- [Docker Engine](https://docs.docker.com/engine/install/) or Docker Desktop
- Node.js 20.9+ _(only needed for local development without Docker)_

## Getting Started

### With Docker (recommended)

```bash
docker compose up --build
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The dev server supports hot-reload via the volume mount.

### Locally

```bash
npm install
npm run dev
```

## Project Structure

```
.
├── app/
│   ├── layout.tsx       # Root layout and metadata
│   ├── page.tsx         # Homepage
│   └── globals.css      # Tailwind imports and CSS variables
├── public/              # Static assets
├── Dockerfile
├── docker-compose.yml
└── next.config.ts
```

## Notes

- **Turbopack** is the default bundler in Next.js 16 for both `next dev` and `next build`. Custom webpack config will cause build failures — use Turbopack equivalents instead.
- If files in this repo are owned by `root` after a Docker run, fix with:
  ```bash
  sudo chown -R $USER:$USER .
  ```

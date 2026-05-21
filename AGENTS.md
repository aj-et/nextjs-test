<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Next.js 16 — key facts for this project

- **Turbopack is the default** for both `next dev` and `next build`. Do not add a `webpack` config to `next.config.ts` — it will be silently ignored in dev and will **crash the production build**.
- To opt back into webpack explicitly: `next dev --webpack` / `next build --webpack`.
- **`next lint` is gone** — replaced by the ESLint CLI directly. The `lint` script in `package.json` is `"eslint"`, not `"next lint"`.
- **`middleware.ts` is deprecated** — the new convention is `proxy.ts`. See `node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/proxy.md`.
- **Node.js minimum is 20.9** — Node 18 is no longer supported.
- **Dev server binds to `0.0.0.0` by default** — no `HOSTNAME` env var or `-H` flag needed for Docker.
- **Hot-reload in Docker on WSL2 (Linux)** works natively via inotify. No polling workaround needed. The Mac/Windows Docker HMR slowness does not apply here.
- Turbopack configuration has moved out of `experimental`: use `turbopack: { ... }` at the top level of `next.config.ts` (not `experimental.turbopack`).

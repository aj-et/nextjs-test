export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 dark:bg-black px-6 py-24">
      <main className="w-full max-w-2xl space-y-10">
        <div className="space-y-3">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Next.js Docker Starter
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            A minimal development starter using Next.js 16, React 19, Tailwind CSS v4,
            and Docker — built for WSL2 on Ubuntu.
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
            Stack
          </h2>
          <ul className="space-y-1 text-zinc-700 dark:text-zinc-300">
            {[
              "Next.js 16 — App Router, Turbopack by default",
              "React 19",
              "TypeScript 5",
              "Tailwind CSS v4",
              "Docker + Docker Compose",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-zinc-400">—</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
            Quick Start
          </h2>
          <div className="space-y-2">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">With Docker (recommended):</p>
            <pre className="rounded-lg bg-zinc-900 px-5 py-4 text-sm text-zinc-100 overflow-x-auto">
              <code>docker compose up --build</code>
            </pre>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">Locally:</p>
            <pre className="rounded-lg bg-zinc-900 px-5 py-4 text-sm text-zinc-100 overflow-x-auto">
              <code>npm install && npm run dev</code>
            </pre>
          </div>
        </section>
      </main>
    </div>
  );
}

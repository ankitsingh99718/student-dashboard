export default function HeroTile() {
  return (
    <article className="relative col-span-2 row-span-2 overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 p-8">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-500/10" />

      <div className="relative z-10">
        <h1 className="text-5xl font-bold">
          Welcome back, Ankit 👋
        </h1>

        <p className="mt-6 text-lg text-zinc-400">
          Keep learning.
          <span className="ml-2 font-semibold text-orange-400">
            🔥 12 day streak
          </span>
        </p>

        <div className="mt-10 flex gap-6">
          <div>
            <p className="text-3xl font-bold text-cyan-400">
              4
            </p>
            <p className="text-zinc-500">
              Active Courses
            </p>
          </div>

          <div>
            <p className="text-3xl font-bold text-purple-400">
              67%
            </p>
            <p className="text-zinc-500">
              Avg Progress
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
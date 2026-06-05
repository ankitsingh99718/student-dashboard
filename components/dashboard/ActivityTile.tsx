export default function ActivityTile() {
  const levels = [
    "bg-cyan-500/20",
    "bg-cyan-500/40",
    "bg-cyan-500/60",
    "bg-cyan-500/80",
  ];

  const activity = [
    0,1,2,3,1,2,3,
    1,2,0,3,2,1,0,
    3,2,1,0,1,2,3,
    2,1,3,0,2,3,1,
    0,1,2,3,1,2,0
  ];

  return (
    <article className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
      <h2 className="mb-5 text-xl font-semibold">
        Activity
      </h2>

      <div className="grid grid-cols-7 gap-2">
        {activity.map((level, i) => (
          <div
            key={i}
            className={`h-4 w-4 rounded ${levels[level]}`}
          />
        ))}
      </div>
    </article>
  );
}
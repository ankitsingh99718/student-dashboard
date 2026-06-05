import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-zinc-950 text-white">
      <div className="text-center">
        <h1 className="text-6xl font-bold">
          LearnX
        </h1>

        <p className="mt-4 text-zinc-400">
          Student Learning Dashboard
        </p>

        <Link
          href="/dashboard"
          className="mt-8 inline-block rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-black hover:bg-cyan-400"
        >
          Open Dashboard →
        </Link>
      </div>
    </main>
  );
}
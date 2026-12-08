import { Zap } from "lucide-react";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-2xl space-y-6 px-5 py-10">
      <div className="flex items-center gap-2.5">
        <Zap className="h-6 w-6 text-violet-400" />
        <h1 className="text-xl font-semibold tracking-tight">QuickVault Capture</h1>
      </div>
      <p className="text-sm text-slate-300">
        Zero-wait offline capture for Obsidian. Write Markdown or record voice notes immediately and
        flush to your vault inbox later.
      </p>
      <textarea
        className="h-48 w-full rounded-lg border border-slate-800 bg-slate-900 p-4 text-sm text-slate-100 placeholder-slate-500 focus:border-violet-500 focus:outline-none"
        placeholder="Start typing immediately..."
      />
    </main>
  );
}

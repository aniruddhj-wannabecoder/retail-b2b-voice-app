"use client";

import { useState } from "react";

export default function DebugPanel({ lines }: { lines: string[] }) {
  const [open, setOpen] = useState(true);
  if (!lines.length) return null;
  return (
    <div className="border-t border-black/10 bg-black/90 text-green-300 font-mono text-[10px] leading-tight">
      <button
        className="w-full flex items-center justify-between px-3 py-1.5 text-white/70 hover:bg-white/5"
        onClick={() => setOpen((v) => !v)}
      >
        <span>◉ debug ({lines.length})</span>
        <span>{open ? "▾" : "▸"}</span>
      </button>
      {open && (
        <div className="max-h-36 overflow-y-auto scrollbar-thin px-3 pb-2 space-y-0.5">
          {lines.slice(-24).map((l, i) => (
            <div key={i} className="whitespace-pre-wrap break-all">{l}</div>
          ))}
        </div>
      )}
    </div>
  );
}

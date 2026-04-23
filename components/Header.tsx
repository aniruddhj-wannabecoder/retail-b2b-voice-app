"use client";

import clsx from "clsx";
import { useApp } from "@/lib/store";

export default function Header({
  status,
}: {
  status: "idle" | "connecting" | "connected" | "error";
}) {
  const agentSpeaking = useApp((s) => s.isAgentSpeaking);
  const live = status === "connected";

  return (
    <header className="sticky top-0 z-10 flex items-center gap-3 border-b border-black/5 bg-white/90 backdrop-blur px-4 py-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-white font-bold">
        B
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-ink leading-tight">Bazaar Sahayak</div>
        <div className="flex items-center gap-1.5 text-[11px] text-muted">
          <span
            className={clsx(
              "h-2 w-2 rounded-full",
              live ? (agentSpeaking ? "bg-accent animate-pulse" : "bg-green-500") : "bg-gray-400"
            )}
          />
          {status === "connecting"
            ? "connecting..."
            : live
            ? agentSpeaking
              ? "speaking"
              : "listening"
            : "offline"}
        </div>
      </div>
    </header>
  );
}

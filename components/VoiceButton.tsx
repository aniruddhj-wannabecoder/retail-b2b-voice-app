"use client";

import clsx from "clsx";
import { useApp } from "@/lib/store";

interface Props {
  status: "idle" | "connecting" | "connected" | "error";
  onStart: () => void;
  onStop: () => void;
}

export default function VoiceButton({ status, onStart, onStop }: Props) {
  const agentSpeaking = useApp((s) => s.isAgentSpeaking);
  const connected = status === "connected";
  const connecting = status === "connecting";

  const label = connecting
    ? "Connecting..."
    : connected
    ? agentSpeaking
      ? "Agent bol raha hai..."
      : "Sun raha hoon..."
    : "Bolke order dein";

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={connected ? onStop : onStart}
        disabled={connecting}
        className={clsx(
          "relative flex h-14 w-14 items-center justify-center rounded-full text-white transition",
          connected ? "bg-red-500 hover:bg-red-600" : "bg-brand hover:bg-brand-dark",
          connected && !agentSpeaking && "voice-pulse",
          connecting && "opacity-60"
        )}
        aria-label={connected ? "Stop voice session" : "Start voice session"}
      >
        {connected ? <StopIcon /> : <MicIcon />}
      </button>
      <div className="flex flex-col leading-tight">
        <span className="text-sm font-semibold text-ink">{label}</span>
        <span className="text-xs text-muted">
          {connected ? "Tap to end" : "Hindi me bol sakte ho"}
        </span>
      </div>
    </div>
  );
}

function MicIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="9" y="3" width="6" height="12" rx="3" fill="currentColor" />
      <path d="M5 11v1a7 7 0 0 0 14 0v-1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 19v3M8 22h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
function StopIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" />
    </svg>
  );
}

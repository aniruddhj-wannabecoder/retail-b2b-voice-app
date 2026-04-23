"use client";

import ChatContainer from "@/components/ChatContainer";
import DebugPanel from "@/components/DebugPanel";
import Header from "@/components/Header";
import VoiceButton from "@/components/VoiceButton";
import { useVoiceAgent } from "@/hooks/useVoiceAgent";

export default function Home() {
  const { status, error, start, stop, debugLog } = useVoiceAgent();

  return (
    <main className="flex h-[100dvh] w-full flex-col items-center bg-bg">
      <div className="flex h-full w-full max-w-[480px] flex-col bg-white shadow-soft md:my-4 md:h-[calc(100dvh-2rem)] md:rounded-3xl overflow-hidden">
        <Header status={status} />
        <ChatContainer />
        <div className="border-t border-black/5 bg-white/95 backdrop-blur px-4 py-3">
          {error && (
            <div className="mb-2 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700 border border-red-100">
              {error}
            </div>
          )}
          <VoiceButton status={status} onStart={start} onStop={stop} />
        </div>
        <DebugPanel lines={debugLog} />
      </div>
    </main>
  );
}

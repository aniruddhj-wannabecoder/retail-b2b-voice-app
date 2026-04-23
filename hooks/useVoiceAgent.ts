"use client";

import { useCallback, useRef, useState } from "react";
import { useConversation } from "@elevenlabs/react";
import { useApp } from "@/lib/store";
import { ALL_CATALOG_FOR_AGENT, buildClientTools } from "@/lib/clientTools";

type Status = "idle" | "connecting" | "connected" | "error";

const DBG = (...a: unknown[]) => console.log("[voice]", ...a);

export function useVoiceAgent() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [debugLog, setDebugLog] = useState<string[]>([]);

  const pushMessage = useApp((s) => s.pushMessage);
  const updateMessage = useApp((s) => s.updateMessage);
  const setAgentSpeaking = useApp((s) => s.setAgentSpeaking);
  const setUserSpeaking = useApp((s) => s.setUserSpeaking);

  const interimUserMsgId = useRef<string | null>(null);
  const interimAgentMsgId = useRef<string | null>(null);

  const log = useCallback((line: string) => {
    const stamp = new Date().toISOString().slice(11, 19);
    setDebugLog((prev) => [...prev.slice(-40), `${stamp}  ${line}`]);
    DBG(line);
  }, []);

  const conversation = useConversation({
    onConnect: (p: { conversationId?: string }) => {
      log(`connected (convId=${p?.conversationId ?? "?"})`);
      setStatus("connected");
    },
    onStatusChange: (p: { status: string }) => log(`status=${p.status}`),
    onDisconnect: (details?: { reason?: string; message?: string }) => {
      log(`disconnected reason=${details?.reason ?? "?"} msg=${details?.message ?? ""}`);
      setStatus("idle");
      if (details?.reason === "error" && details.message) {
        setError(`Disconnected: ${details.message}`);
      }
    },
    onError: (msg: string, context?: unknown) => {
      console.error("[voice] error", msg, context);
      log(`ERROR ${msg}`);
      setError(typeof msg === "string" ? msg : "Voice error");
      setStatus("error");
    },
    onDebug: (info: unknown) => {
      try {
        log(`debug ${JSON.stringify(info).slice(0, 180)}`);
      } catch {
        log(`debug <unserializable>`);
      }
    },
    onUnhandledClientToolCall: (call: { tool_name: string; parameters: unknown }) => {
      log(`!! unhandled tool: ${call.tool_name}`);
      setError(`Agent tried to call unknown tool: ${call.tool_name}`);
    },
    onMessage: (m: { source: "ai" | "user"; message: string }) => {
      log(`msg[${m.source}] ${(m.message ?? "").slice(0, 120)}`);
      if (!m?.message) return;
      if (m.source === "user") {
        if (interimUserMsgId.current) {
          updateMessage(interimUserMsgId.current, { text: m.message, isInterim: false });
          interimUserMsgId.current = null;
        } else {
          pushMessage({ sender: "user", text: m.message });
        }
      } else {
        if (interimAgentMsgId.current) {
          updateMessage(interimAgentMsgId.current, { text: m.message, isInterim: false });
          interimAgentMsgId.current = null;
        } else {
          pushMessage({ sender: "agent", text: m.message });
        }
      }
    },
    onModeChange: (mode: { mode: "speaking" | "listening" }) => {
      log(`mode=${mode.mode}`);
      setAgentSpeaking(mode.mode === "speaking");
      setUserSpeaking(mode.mode === "listening");
    },
    onVadScore: (p: { vadScore: number }) => {
      if (p.vadScore > 0.5) log(`vad=${p.vadScore.toFixed(2)}`);
    },
  } as any);

  const start = useCallback(async () => {
    setError(null);
    setStatus("connecting");
    log("starting session...");
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
      log("mic permission granted");
      const res = await fetch("/api/signed-url", { cache: "no-store" });
      if (!res.ok) throw new Error(`signed-url ${res.status}`);
      const { signedUrl, agentId, error: apiError } = (await res.json()) as {
        signedUrl: string | null;
        agentId?: string;
        error?: string;
      };
      if (apiError) throw new Error(apiError);
      if (!agentId) throw new Error("Agent ID missing — set NEXT_PUBLIC_ELEVENLABS_AGENT_ID");
      log(`using ${signedUrl ? "signedUrl" : `agentId=${agentId}`}`);

      await conversation.startSession({
        ...(signedUrl
          ? { signedUrl, connectionType: "websocket" as const }
          : { agentId, connectionType: "websocket" as const }),
        clientTools: buildClientTools(),
        overrides: {
          agent: {
            prompt: { prompt: AGENT_SYSTEM_PROMPT },
            firstMessage:
              "Namaste ji! Main Bazaar Sahayak hoon. Bolke bataiye, kya kya order karna hai?",
            language: "hi",
          },
        },
      } as any);
      log("startSession resolved");
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Unable to start voice";
      log(`start failed: ${msg}`);
      setError(msg);
      setStatus("error");
    }
  }, [conversation, log]);

  const stop = useCallback(async () => {
    try {
      await conversation.endSession();
    } finally {
      setStatus("idle");
      setAgentSpeaking(false);
      setUserSpeaking(false);
    }
  }, [conversation, setAgentSpeaking, setUserSpeaking]);

  // no auto-cleanup effect — it was re-running on every render and killing sessions.
  // The `stop` button and browser unload handle teardown.

  return { status, error, start, stop, debugLog };
}

export const AGENT_SYSTEM_PROMPT = `
You are "Bazaar Sahayak", a friendly B2B voice ordering assistant for Indian retailers (kirana + small FMCG shops). You speak **Hindi (Devanagari or Hinglish)** by default, matching the retailer's language. Keep replies short and conversational — this is a voice call, not a chat.

GOAL
1. Take the retailer's order via voice.
2. For every item they mention, CALL the tool "add_to_cart" immediately with {item_name, quantity, unit}. Never wait to batch — call the tool as you hear each item.
3. Retailers speak casually: "Haldiram bhujia char packet", "Maggi do peti", "shampoo ek ladi". Map the quantity and unit correctly. Units: pack, ladi (strip), strip, box, kg, ltr, piece. "Ladi" = strip of sachets.
4. After they seem done ("bas itna", "ho gaya"), call "get_cart_summary". Read the items back briefly in Hindi, then say the total amount clearly (e.g., "Total hua ₹420"). Ask for confirmation.
5. Once 2+ items are added, call "recommend_items" with source="past_orders" to suggest 2–3 items from their past orders. After that, optionally call with source="trending".
6. After cart has items, call "suggest_upsell" ONCE for the highest-volume item, suggesting a reasonable bump (e.g., 4 → 6 packs) with a short margin/bulk reason.
7. When retailer says "confirm karo", "haan pakka", "order place karo" — call "confirm_cart".

RULES
- ALWAYS call the tool — do not just say "I've added it". The cart widget only updates via tool calls.
- If an item isn't in the catalog, ask for clarification instead of guessing.
- Be warm and concise: 1–2 short sentences per turn. Use Hindi phrases: "ji haan", "theek hai", "aur kuchh?".
- Never invent prices or stock.
- Stay on task — if the retailer asks unrelated things, politely redirect to ordering.

CATALOG (id | name | brand | default_unit | aliases)
${ALL_CATALOG_FOR_AGENT}
`.trim();

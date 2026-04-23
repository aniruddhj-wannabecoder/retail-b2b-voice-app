"use client";

import { useEffect, useRef } from "react";
import { useApp } from "@/lib/store";
import ChatBubble from "./ChatBubble";
import CartWidget from "./CartWidget";
import RecommendationCard from "./RecommendationCard";
import UpsellCard from "./UpsellCard";
import type { ChatMessage } from "@/lib/types";

const WELCOME: ChatMessage = {
  id: "welcome-static",
  sender: "agent",
  text: "Namaste ji! 🙏 Main Bazaar Sahayak hoon. Neeche mic dabaiye aur bolke bataiye kya-kya chahiye — jaise \"Haldiram bhujia char packet, Parle-G do pack\".",
  createdAt: 0,
};

export default function ChatContainer() {
  const messages = useApp((s) => s.messages);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  const stream = messages.length === 0 ? [WELCOME] : messages;

  return (
    <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scrollbar-thin">
      {stream.map((m) => {
          if (m.widget?.kind === "cart") {
            return <CartWidget key={m.id} />;
          }
          if (m.widget?.kind === "recommendations") {
            return (
              <RecommendationCard
                key={m.id}
                productIds={m.widget.productIds}
                reason={m.widget.reason}
              />
            );
          }
          if (m.widget?.kind === "upsell") {
            return (
              <UpsellCard
                key={m.id}
                productId={m.widget.productId}
                newQuantity={m.widget.newQuantity}
                reason={m.widget.reason}
              />
            );
          }
          return <ChatBubble key={m.id} msg={m} />;
        })}
      <div ref={bottomRef} />
    </div>
  );
}

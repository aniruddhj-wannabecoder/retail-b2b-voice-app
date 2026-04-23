"use client";

import clsx from "clsx";
import type { ChatMessage } from "@/lib/types";

export default function ChatBubble({ msg }: { msg: ChatMessage }) {
  const isUser = msg.sender === "user";
  return (
    <div className={clsx("fade-up flex w-full", isUser ? "justify-end" : "justify-start")}>
      <div
        className={clsx(
          "max-w-[82%] rounded-2xl px-4 py-2.5 text-[15px] leading-snug shadow-soft",
          isUser
            ? "bg-brand text-white rounded-br-sm"
            : "bg-white text-ink rounded-bl-sm border border-black/5",
          msg.isInterim && "opacity-60 italic"
        )}
      >
        {msg.text}
      </div>
    </div>
  );
}

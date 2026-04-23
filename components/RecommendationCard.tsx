"use client";

import { getById } from "@/lib/products";
import { useApp } from "@/lib/store";

export default function RecommendationCard({
  productIds,
  reason,
}: {
  productIds: string[];
  reason: string;
}) {
  const addItem = useApp((s) => s.addOrUpdateItem);

  return (
    <div className="fade-up rounded-2xl bg-white border border-black/5 shadow-soft p-4">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-accent">
        <span>✨</span> Aapke liye suggestion
      </div>
      <div className="mt-1 text-sm text-muted">{reason}</div>

      <div className="mt-3 flex gap-2 overflow-x-auto scrollbar-thin -mx-1 px-1 pb-1">
        {productIds.map((id) => {
          const p = getById(id);
          if (!p) return null;
          return (
            <div
              key={id}
              className="min-w-[150px] flex-shrink-0 rounded-xl border border-black/5 bg-bg p-3"
            >
              <div className="text-[13px] font-semibold text-ink leading-tight">{p.name}</div>
              <div className="mt-1 text-[11px] text-muted">
                {p.brand} · ₹{p.pricePerUnit}/{p.unit}
              </div>
              <button
                onClick={() => addItem(p.id, 1)}
                className="mt-2 w-full rounded-full bg-brand px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-dark"
              >
                + Add 1 {p.unit}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

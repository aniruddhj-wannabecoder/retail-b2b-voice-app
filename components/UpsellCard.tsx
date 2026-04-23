"use client";

import { getById } from "@/lib/products";
import { useApp } from "@/lib/store";

export default function UpsellCard({
  productId,
  newQuantity,
  reason,
}: {
  productId: string;
  newQuantity: number;
  reason: string;
}) {
  const setQty = useApp((s) => s.setItemQuantity);
  const current = useApp((s) => s.cart.find((c) => c.productId === productId)?.quantity ?? 0);
  const p = getById(productId);
  if (!p) return null;
  const accepted = current >= newQuantity;

  return (
    <div className="fade-up rounded-2xl border border-accent/30 bg-gradient-to-br from-orange-50 to-white shadow-soft p-4">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-accent">
        <span>🔥</span> Bulk deal
      </div>
      <div className="mt-1 text-sm text-ink">
        <span className="font-semibold">{p.name}</span> ki quantity{" "}
        <span className="tabular-nums">{current}</span> se{" "}
        <span className="tabular-nums font-semibold">{newQuantity}</span> {p.unit}s kar lein?
      </div>
      <div className="mt-1 text-xs text-muted">{reason}</div>

      <div className="mt-3 flex gap-2">
        <button
          onClick={() => setQty(productId, newQuantity)}
          disabled={accepted}
          className="flex-1 rounded-full bg-accent px-3 py-2 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-50"
        >
          {accepted ? "✓ Updated" : `Haan, ${newQuantity} kar do`}
        </button>
        <button
          className="rounded-full border border-black/10 bg-white px-3 py-2 text-sm font-semibold text-muted hover:bg-bg"
          onClick={() => setQty(productId, current)}
        >
          Nahi
        </button>
      </div>
    </div>
  );
}

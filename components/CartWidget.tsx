"use client";

import { cartTotal, useApp } from "@/lib/store";

export default function CartWidget() {
  const cart = useApp((s) => s.cart);
  const confirmed = useApp((s) => s.cartConfirmed);
  const setQty = useApp((s) => s.setItemQuantity);
  const removeItem = useApp((s) => s.removeItem);
  const confirmCart = useApp((s) => s.confirmCart);

  if (!cart.length) {
    return (
      <div className="fade-up rounded-2xl bg-white border border-black/5 p-4 text-sm text-muted shadow-soft">
        Cart khali hai. Bolke item add karwa sakte ho.
      </div>
    );
  }

  const total = cartTotal(cart);

  return (
    <div className="fade-up rounded-2xl bg-white border border-black/5 shadow-soft overflow-hidden">
      <div className="flex items-center justify-between px-4 pt-3 pb-2">
        <div className="text-xs font-semibold uppercase tracking-wide text-brand">
          Aapka Cart
        </div>
        <div className="text-xs text-muted">{cart.length} items</div>
      </div>

      <ul className="divide-y divide-black/5">
        {cart.map((item) => (
          <li key={item.productId} className="flex items-center gap-3 px-4 py-2.5">
            <div className="flex-1 min-w-0">
              <div className="truncate text-[14px] font-medium text-ink">{item.name}</div>
              <div className="text-[11px] text-muted">
                {item.brand} · ₹{item.pricePerUnit}/{item.unit}
              </div>
            </div>
            <div className="flex items-center gap-1 rounded-full bg-brand-light px-1 py-1">
              <button
                aria-label="decrease"
                className="h-7 w-7 rounded-full bg-white text-brand font-bold disabled:opacity-40"
                onClick={() => setQty(item.productId, item.quantity - 1)}
                disabled={confirmed}
              >
                −
              </button>
              <span className="w-8 text-center text-sm font-semibold text-ink tabular-nums">
                {item.quantity}
              </span>
              <button
                aria-label="increase"
                className="h-7 w-7 rounded-full bg-white text-brand font-bold disabled:opacity-40"
                onClick={() => setQty(item.productId, item.quantity + 1)}
                disabled={confirmed}
              >
                +
              </button>
            </div>
            <button
              aria-label="remove"
              className="text-muted hover:text-red-500 text-lg disabled:opacity-30"
              onClick={() => removeItem(item.productId)}
              disabled={confirmed}
            >
              ×
            </button>
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between border-t border-black/5 bg-brand-light/40 px-4 py-3">
        <div>
          <div className="text-[11px] uppercase tracking-wide text-muted">Total</div>
          <div className="text-lg font-bold text-ink">₹{total.toLocaleString("en-IN")}</div>
        </div>
        {confirmed ? (
          <div className="rounded-full bg-green-100 px-3 py-1.5 text-sm font-semibold text-green-700">
            ✓ Confirmed
          </div>
        ) : (
          <button
            className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
            onClick={confirmCart}
          >
            Order confirm karo
          </button>
        )}
      </div>
    </div>
  );
}

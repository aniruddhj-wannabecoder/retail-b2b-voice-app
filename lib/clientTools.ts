"use client";

import { cartTotal, useApp } from "./store";
import {
  PAST_ORDER_PRODUCT_IDS,
  PRODUCTS,
  TRENDING_PRODUCT_IDS,
  findProduct,
  getById,
} from "./products";
import type { Unit } from "./types";

/**
 * Client tools are JavaScript functions the ElevenLabs agent can call directly
 * in the browser. Names must match the tool names configured in the agent
 * dashboard. Each tool returns a short string the agent speaks back as context.
 */
export function buildClientTools() {
  const uid = () => Math.random().toString(36).slice(2, 10);

  return {
    /** Add an item to the cart (called every time the retailer says "X ki Y packs"). */
    add_to_cart: async (params: {
      item_name: string;
      quantity: number;
      unit?: Unit;
    }) => {
      const { item_name, quantity, unit } = params ?? ({} as any);
      const store = useApp.getState();
      const added = store.addOrUpdateItem(item_name, quantity, unit);
      if (!added) {
        return `Sorry, "${item_name}" catalog me nahi mila. Please clarify.`;
      }
      return `Added ${added.quantity} ${added.unit}(s) of ${added.name} to cart.`;
    },

    /** Update quantity of an existing cart line. */
    update_cart_item: async (params: {
      item_name: string;
      quantity: number;
    }) => {
      const ok = useApp
        .getState()
        .setItemQuantity(params.item_name, params.quantity);
      if (!ok) return `Item "${params.item_name}" nahi mila.`;
      return `Updated ${params.item_name} to ${params.quantity}.`;
    },

    /** Remove an item from the cart. */
    remove_from_cart: async (params: { item_name: string }) => {
      const ok = useApp.getState().removeItem(params.item_name);
      return ok
        ? `Removed ${params.item_name} from cart.`
        : `"${params.item_name}" cart me nahi tha.`;
    },

    /**
     * Suggest items based on past orders or trending with similar retailers.
     * Renders a recommendation card inside the chat so the user can tap "Add".
     */
    recommend_items: async (params: {
      reason?: string;
      source?: "past_orders" | "trending";
      max?: number;
    }) => {
      const store = useApp.getState();
      const source = params?.source ?? "past_orders";
      const pool =
        source === "trending" ? TRENDING_PRODUCT_IDS : PAST_ORDER_PRODUCT_IDS;
      const inCart = new Set(store.cart.map((c) => c.productId));
      const candidates = pool
        .filter((id) => !inCart.has(id))
        .slice(0, Math.max(1, Math.min(params?.max ?? 3, 4)));
      if (!candidates.length) {
        return "No new recommendations right now.";
      }
      store.pushMessage({
        sender: "agent",
        widget: {
          kind: "recommendations",
          productIds: candidates,
          reason:
            params?.reason ??
            (source === "past_orders"
              ? "Aap inhe aksar mangate ho"
              : "Aapke jaise retailers ye bhi order kar rahe hain"),
        },
      });
      const names = candidates.map((id) => getById(id)?.name).join(", ");
      return `Showed recommendations: ${names}`;
    },

    /**
     * Propose increasing the quantity of an existing cart item (upsell card).
     * The agent should call this AFTER the retailer has added at least a couple items.
     */
    suggest_upsell: async (params: {
      item_name: string;
      new_quantity: number;
      reason?: string;
    }) => {
      const p = getById(params.item_name) ?? findProduct(params.item_name);
      if (!p) return `Item "${params.item_name}" nahi mila.`;
      const current = useApp
        .getState()
        .cart.find((c) => c.productId === p.id)?.quantity;
      if (!current) return `Item "${p.name}" abhi cart me nahi hai.`;
      const target = Math.max(current + 1, Math.round(params.new_quantity));
      useApp.getState().pushMessage({
        sender: "agent",
        widget: {
          kind: "upsell",
          productId: p.id,
          newQuantity: target,
          reason:
            params.reason ??
            `Bulk me lene par better margin — ${target} ${p.unit}s le lijiye?`,
        },
      });
      return `Suggested upsell of ${p.name} to ${target}.`;
    },

    /** Mark the cart as confirmed (order placed). */
    confirm_cart: async () => {
      const store = useApp.getState();
      if (!store.cart.length) return "Cart empty hai.";
      store.confirmCart();
      store.pushMessage({
        sender: "agent",
        text: "Order confirm ho gaya hai ✅",
      });
      return `Confirmed cart with ${store.cart.length} items.`;
    },

    /** Ask the agent what's currently in cart — so it can talk accurately. */
    get_cart_summary: async () => {
      const { cart } = useApp.getState();
      if (!cart.length) return "Cart is empty.";
      const lines = cart.map((c) => `${c.quantity} ${c.unit} ${c.name}`).join("; ");
      const total = cartTotal(cart);
      return `${lines}. Total: ₹${total} (say "${total} rupees" to the retailer).`;
    },

    /** Lookup whether a spoken item is in our catalog (for clarifications). */
    lookup_product: async (params: { query: string }) => {
      const p = findProduct(params?.query ?? "");
      if (!p) return `"${params?.query}" catalog me nahi mila.`;
      return `${p.name} (${p.brand}, ${p.packSize ?? ""}) — ₹${p.pricePerUnit}/${p.unit}`;
    },
  };
}

export const ALL_CATALOG_FOR_AGENT = PRODUCTS.map(
  (p) => `${p.id} | ${p.name} | ${p.brand} | ${p.unit} | ${p.aliases.join(", ")}`
).join("\n");

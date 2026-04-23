"use client";

import { create } from "zustand";
import type { CartItem, ChatMessage, Unit } from "./types";
import { findProduct, getById } from "./products";

interface AppState {
  messages: ChatMessage[];
  cart: CartItem[];
  cartConfirmed: boolean;
  isAgentSpeaking: boolean;
  isUserSpeaking: boolean;

  pushMessage: (m: Omit<ChatMessage, "id" | "createdAt"> & { id?: string }) => string;
  updateMessage: (id: string, patch: Partial<ChatMessage>) => void;
  clearMessages: () => void;

  addOrUpdateItem: (nameOrId: string, quantity: number, unit?: Unit) => CartItem | null;
  removeItem: (nameOrId: string) => boolean;
  setItemQuantity: (nameOrId: string, quantity: number) => boolean;
  confirmCart: () => void;
  clearCart: () => void;

  ensureCartWidget: () => void;
  setAgentSpeaking: (v: boolean) => void;
  setUserSpeaking: (v: boolean) => void;
}

const uid = () => Math.random().toString(36).slice(2, 10);

export const useApp = create<AppState>((set, get) => ({
  messages: [],
  cart: [],
  cartConfirmed: false,
  isAgentSpeaking: false,
  isUserSpeaking: false,

  pushMessage: (m) => {
    const id = m.id ?? uid();
    set((s) => ({
      messages: [...s.messages, { ...m, id, createdAt: Date.now() }],
    }));
    return id;
  },

  updateMessage: (id, patch) =>
    set((s) => ({
      messages: s.messages.map((m) => (m.id === id ? { ...m, ...patch } : m)),
    })),

  clearMessages: () => set({ messages: [] }),

  addOrUpdateItem: (nameOrId, quantity, unit) => {
    const byId = getById(nameOrId);
    const p = byId ?? findProduct(nameOrId);
    if (!p) return null;
    const q = Math.max(1, Math.round(quantity || 1));
    const u = unit ?? p.unit;
    set((s) => {
      const existing = s.cart.find((c) => c.productId === p.id);
      if (existing) {
        return {
          cartConfirmed: false,
          cart: s.cart.map((c) =>
            c.productId === p.id ? { ...c, quantity: q, unit: u } : c
          ),
        };
      }
      return {
        cartConfirmed: false,
        cart: [
          ...s.cart,
          {
            productId: p.id,
            name: p.name,
            brand: p.brand,
            quantity: q,
            unit: u,
            pricePerUnit: p.pricePerUnit,
          },
        ],
      };
    });
    get().ensureCartWidget();
    return get().cart.find((c) => c.productId === p.id) ?? null;
  },

  removeItem: (nameOrId) => {
    const byId = getById(nameOrId);
    const p = byId ?? findProduct(nameOrId);
    if (!p) return false;
    const before = get().cart.length;
    set((s) => ({
      cartConfirmed: false,
      cart: s.cart.filter((c) => c.productId !== p.id),
    }));
    if (get().cart.length < before) get().ensureCartWidget();
    return get().cart.length < before;
  },

  setItemQuantity: (nameOrId, quantity) => {
    const byId = getById(nameOrId);
    const p = byId ?? findProduct(nameOrId);
    if (!p) return false;
    const q = Math.max(0, Math.round(quantity));
    if (q === 0) {
      set((s) => ({
        cartConfirmed: false,
        cart: s.cart.filter((c) => c.productId !== p.id),
      }));
      get().ensureCartWidget();
      return true;
    }
    set((s) => ({
      cartConfirmed: false,
      cart: s.cart.map((c) =>
        c.productId === p.id ? { ...c, quantity: q } : c
      ),
    }));
    get().ensureCartWidget();
    return true;
  },

  confirmCart: () => {
    set((s) => ({
      cartConfirmed: true,
      cart: s.cart.map((c) => ({ ...c, confirmed: true })),
    }));
  },

  clearCart: () => set({ cart: [], cartConfirmed: false }),

  ensureCartWidget: () => {
    set((s) => ({
      messages: [
        ...s.messages.filter((m) => m.widget?.kind !== "cart"),
        {
          id: uid(),
          sender: "agent",
          widget: { kind: "cart" },
          createdAt: Date.now(),
        },
      ],
    }));
  },

  setAgentSpeaking: (v) => set({ isAgentSpeaking: v }),
  setUserSpeaking: (v) => set({ isUserSpeaking: v }),
}));

export const cartTotal = (items: CartItem[]) =>
  items.reduce((sum, i) => sum + i.pricePerUnit * i.quantity, 0);

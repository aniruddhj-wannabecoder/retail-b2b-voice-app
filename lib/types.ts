export type Unit = "pack" | "ladi" | "strip" | "box" | "kg" | "ltr" | "piece";

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  aliases: string[];
  unit: Unit;
  pricePerUnit: number;
  packSize?: string;
  image?: string;
  frequentlyBoughtWith?: string[];
  upsellSuggestQty?: number;
}

export interface CartItem {
  productId: string;
  name: string;
  brand: string;
  quantity: number;
  unit: Unit;
  pricePerUnit: number;
  confirmed?: boolean;
}

export type Sender = "agent" | "user";

export interface ChatMessage {
  id: string;
  sender: Sender;
  text?: string;
  widget?:
    | { kind: "cart" }
    | { kind: "recommendations"; productIds: string[]; reason: string }
    | { kind: "upsell"; productId: string; newQuantity: number; reason: string };
  createdAt: number;
  isInterim?: boolean;
}

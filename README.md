# Retailer Voice Order (Bazaar Sahayak)

A mobile-first voice + chat ordering app for Indian retailers. The retailer speaks their order in Hindi ("Haldiram bhujia 4 packet, Maggi 2 peti, shampoo ek ladi"), the agent transcribes it live, builds a cart widget inline, recommends items from past orders, and up-sells on high-volume items.

Stack: **Next.js 14 (App Router) + TypeScript + Tailwind + Zustand + ElevenLabs Conversational AI** (`@elevenlabs/react`).

---

## 1. Setup

```bash
cd /Users/cars24/tech_projects/RetailB2BVoiceApp
npm install
```

## 2. Create the ElevenLabs agent (one-time, 5 minutes)

1. Go to https://elevenlabs.io/app/conversational-ai and create a new agent.
2. **Language:** set the primary language to `Hindi` (or `Multilingual`).
3. **Voice:** pick any multilingual voice that supports Hindi (e.g., "Monika - Warm & Youthful").
4. **First message:** _(leave as-is — the client overrides this at session start)_
5. **System prompt:** _(leave as-is — the client overrides this at session start too. If you'd rather configure it in the dashboard, copy the `AGENT_SYSTEM_PROMPT` exported from [hooks/useVoiceAgent.ts](hooks/useVoiceAgent.ts).)_
6. **Client tools** — add each of these **with the exact names** (descriptions help the LLM pick them):

   | Name | Description | Parameters |
   |---|---|---|
   | `add_to_cart` | Add an item to the retailer's cart. Call every time the retailer mentions an item + quantity. | `item_name` (string, required), `quantity` (number, required), `unit` (string, optional — one of pack, ladi, strip, box, kg, ltr, piece) |
   | `update_cart_item` | Change the quantity of an item already in cart. | `item_name` (string), `quantity` (number) |
   | `remove_from_cart` | Remove an item from the cart. | `item_name` (string) |
   | `recommend_items` | Show a recommendation card with items from past orders or trending items. Call once 2+ items are in cart. | `reason` (string, optional), `source` ("past_orders" \| "trending", optional), `max` (number, optional) |
   | `suggest_upsell` | Suggest increasing the quantity of a specific item. Call once, for the biggest item. | `item_name` (string), `new_quantity` (number), `reason` (string, optional) |
   | `confirm_cart` | Mark the cart as confirmed / order placed. | _(no parameters)_ |
   | `get_cart_summary` | Read back what's currently in the cart. | _(no parameters)_ |
   | `lookup_product` | Check if a spoken item name is in our catalog. | `query` (string) |

   All client tools are **synchronous**: response type can be left as the default.

7. **Allow overrides** — enable _"Allow overrides"_ in the agent's advanced settings so the client can pass the Hindi system prompt and first message at session start.
8. Copy the **Agent ID** from the dashboard URL.

## 3. Configure env

Edit `.env.local`:

```bash
NEXT_PUBLIC_ELEVENLABS_AGENT_ID=<paste-agent-id>
# Only fill this in if your agent is marked PRIVATE — for public agents leave empty:
ELEVENLABS_API_KEY=
```

## 4. Run

```bash
npm run dev
```

Open http://localhost:3000 on a phone (same Wi-Fi) or in a mobile viewport. Tap the mic button and speak.

Example flow:
> 🗣️ *"Namaste, Haldiram bhujia char packet, Parle-G do pack, aur shampoo ek ladi de do."*
>
> Agent transcribes → cart widget fills in (4 × Bhujia, 2 × Parle-G, 1 × Clinic Plus Shampoo ladi).
>
> 🗣️ *"Aur?"*
>
> Agent calls `recommend_items` → card shows Tata Salt, Amul Butter, etc. from past orders.
>
> Agent calls `suggest_upsell` → "Bhujia 4 → 6 packs kar lein? Bulk me margin better."
>
> 🗣️ *"Haan, confirm karo."*
>
> Agent calls `confirm_cart` → green ✓ Confirmed.

---

## How it's wired

- **Voice loop** — `@elevenlabs/react` `useConversation()` handles WebRTC mic capture, STT, LLM, TTS. Agent messages stream to `onMessage` → pushed into Zustand chat store.
- **Client tools** — see [lib/clientTools.ts](lib/clientTools.ts). Each tool mutates the Zustand store directly, which re-renders the cart / recommendation / upsell cards inline in chat.
- **Cart widget** — appears automatically the first time the agent calls `add_to_cart`. Lives as a single message in the chat timeline but stays pinned via the `widget: { kind: "cart" }` marker (it pulls live state from Zustand each render).
- **Recommendations** — a new card is pushed each time `recommend_items` runs. Tap "+ Add 1 pack" to add without speaking.
- **Upsell** — one inline card proposing a bigger quantity; tap accept or "Nahi".
- **Mock data** — [lib/products.ts](lib/products.ts) has 14 FMCG items with Hindi/English aliases, past-orders list, trending list. Swap these for your real catalog API when ready.

## Extending

- **Real catalog:** replace `PRODUCTS`, `PAST_ORDER_PRODUCT_IDS`, `TRENDING_PRODUCT_IDS` with fetches to your backend. The `findProduct()` fuzzy-matcher already handles Hindi and Hinglish aliases.
- **Submit order:** call your order API inside `confirm_cart` in [lib/clientTools.ts](lib/clientTools.ts).
- **Retailer auth:** add an auth layer and pass `retailer_id` into the agent as a dynamic variable via `overrides.agent.prompt.promptVariables`.
- **PWA install:** `public/manifest.json` is already set up — the app is installable to home screen on Android/iOS.

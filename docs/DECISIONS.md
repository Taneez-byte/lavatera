# Lavatera — Decisions Log

Last updated: 2026-07-28. This is a summary for continuity, not the full history. For live data, check Notion (Product & Pricing, Open Decisions databases) and Shopify directly.

## Settled — do not re-litigate without being asked

**Brand**
- No-founder-face strategy holds everywhere, including AI-generated content. The Muse's face is never shown, in real photography or AI images. Same body/hands/features throughout; hair, covering, and styling (braids, locs, wigs, hijab, afro) vary freely.
- Brand identity colours are fixed: Rose Blush #EFC5BF, Warm Paper #FBF6F0, Dusty Terracotta #B86E60, Deep Charcoal #1A0D0A. Environmental neutrals (linen, oak, ceramic, marble) are allowed as supporting tones; sage/taupe/caramel/chocolate are not part of the identity.
- Posting cadence: 4 feed posts a week. Named content series (Style Files, Wrapped With Love, etc.) are content-type categories inside that cadence, not additional posting obligations.

**Packaging**
- Switched from branded ziplock pouches + satin drawstring bag to poly mailers (small/medium/large) for cost reasons. The drawstring bag is paused, not discontinued — production chain with tailor/monogrammer still exists if revived.
- Every order gets a styling card and a sticker regardless of tier.
- Gift-with-purchase rule: sticker on every order; butterfly keychain on orders NGN 7,000–19,999; peach blossom candle on orders NGN 20,000+, replacing the keychain. Gifts are order-level costs, never baked into unit price.
- **Candle is gift-only.** Never sold as a standalone SKU, despite earlier drafts treating it as dual-purpose. No retail price, no Shopify listing for it.

**Pricing**
- Final retail prices are a hybrid, set item by item, not strictly Option A (40%) or Option B (44% buffered). See Notion Product & Pricing for the authoritative current price per SKU.
- Lilac Candy and Hello Kitty phone charms are priced near break-even (4–7% real margin) as a deliberate accepted loss. Long-term plan is to replace them with handmade beaded charms rather than reordering.
- Vintage claw clip final price: NGN 2,700 (corrected from an earlier NGN 3,200/3,400 draft).

**Product status**
- Phone suction cup: confirmed a real packaged, sold product across both in-person and Shopify channels. No longer DM-only/informal.
- Sunset lamp: confirmed informal, in-person sale only, plain nylon bag, no branded packaging. In-person price: NGN 7,000.

**Shopify**
- 7 claw clip products live and ACTIVE on the Shopify store (lavatera.shop) with descriptions, prices, and images attached: Wave Dots Red, Ankola Red Bow, Small Scissors Berry, Bow Gold Label Pink, Glossy Wavy Cherry Red, Glossy Wavy Leopard, Vintage.
- Images were pulled from Notion product pages (which serve temporary 5-minute signed URLs) and pushed to Shopify immediately on fetch. If any product's images look broken in the Shopify admin, the fix is: re-open the product's Notion page, grab the fresh image URLs, and push again via `update-product` — don't assume the old signed URL still works.

## Still open — needs a decision before proceeding

1. **White flower phone charm and Cute phone charm** — stock never arrived from the supplier. Still being chased. Excluded from pricing and content until resolved.
2. **Ear cuff** — recurring styling prop in photography, not a confirmed sellable SKU. Never named or CTA'd in captions. Needs a decision: sell on request, source as real inventory, or drop from shots.
3. **Bag "full" threshold** for multi-item poly mailer orders was never defined by item count, weight, or volume — packers currently have no written rule.
4. **Large poly mailer capacity** for dimensional clip shapes (bow, figure-8) was estimated from dimensions, not physically tested.
5. **Remaining SKUs beyond claw clips** (phone charms, scarves, candle, bottle, cup) still need to be created on Shopify the same way the 7 clips were — pull final prices from Notion Product & Pricing, write descriptions, attach images from Notion.

## How pricing math works, if extending to new SKUs

Retail price = (landed cost + packaging cost) ÷ target margin, rounded to nearest 100.
- Packaging cost: pouch tier ≈ 347 NGN (small poly mailer + card + sticker), bag tier ≈ 449 NGN (large poly mailer + card + sticker). Confirm current mailer costs in Notion before reusing these numbers — they may have changed.
- Target margin is not a fixed single number anymore; final prices were set item by item. Check real margin per item in the "Real Margin at Final Price" column in Notion before assuming 40% or 44%.

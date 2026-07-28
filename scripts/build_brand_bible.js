const fs = require("fs");
const { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell,
  WidthType, ShadingType, AlignmentType, PageBreak } = require("docx");

const ROSE = "B86E60";

function title(text) {
  return new Paragraph({ text, heading: HeadingLevel.TITLE, alignment: AlignmentType.CENTER });
}
function part(text) {
  return new Paragraph({
    children: [new TextRun({ text, bold: true, size: 32, color: ROSE })],
    spacing: { before: 600, after: 200 },
    pageBreakBefore: true,
  });
}
function h1(text) {
  return new Paragraph({ text, heading: HeadingLevel.HEADING_1, spacing: { before: 300, after: 150 } });
}
function h2(text) {
  return new Paragraph({ text, heading: HeadingLevel.HEADING_2, spacing: { before: 200, after: 100 } });
}
function h3(text) {
  return new Paragraph({ text, heading: HeadingLevel.HEADING_3, spacing: { before: 150, after: 80 } });
}
function body(text, opts = {}) {
  return new Paragraph({ children: [new TextRun({ text, ...opts })], spacing: { after: 120 } });
}
function bullet(text, opts = {}) {
  return new Paragraph({ children: [new TextRun({ text, ...opts })], bullet: { level: 0 }, spacing: { after: 80 } });
}
function note(text) {
  return new Paragraph({
    children: [new TextRun({ text: "Editor's note: " + text, italics: true, size: 20, color: "8A6A00" })],
    spacing: { before: 100, after: 200 },
  });
}
function quote(text) {
  return new Paragraph({
    children: [new TextRun({ text, italics: true, size: 24 })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 150, after: 150 },
  });
}
function cell(text, opts = {}) {
  return new TableCell({
    width: opts.width || { size: 25, type: WidthType.PERCENTAGE },
    shading: opts.header ? { type: ShadingType.CLEAR, fill: ROSE } : undefined,
    children: [new Paragraph({
      children: [new TextRun({ text, bold: !!opts.header, color: opts.header ? "FFFFFF" : "000000" })],
    })],
  });
}
function row(cells) { return new TableRow({ children: cells }); }

const children = [];

// ============ COVER ============
children.push(
  title("lavatera."),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    children: [new TextRun({ text: "THE BRAND CONTENT BIBLE", italics: true, size: 28 })],
    spacing: { after: 100 },
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    children: [new TextRun({ text: "Version 1.0 — Curate Your Aesthetics", size: 20, color: "666666" })],
    spacing: { after: 400 },
  }),
  body("This is the single reference document for every photo, video, AI-assisted image, caption, and story Lavatera produces. Where an earlier draft of this manual contradicted itself or a decision already made elsewhere, that section has been corrected here rather than duplicated. Those corrections are marked with a short editor's note so the change is visible, not silent.")
);

// ============ PART ONE: BRAND FOUNDATION ============
children.push(part("PART ONE — BRAND FOUNDATION"));

children.push(h1("Chapter 1 — The Brand DNA"));
children.push(h2("Mission"));
children.push(body("To help women express their personal style through thoughtfully curated accessories that make everyday moments feel beautiful."));
children.push(h2("Vision"));
children.push(body("To become Africa's most loved aesthetic accessories brand — known not just for beautiful products, but for inspiring a lifestyle that feels intentional, feminine, and effortlessly elegant."));
children.push(h2("Brand Promise"));
children.push(quote("Every Lavatera purchase should feel like opening a gift you've been waiting for."));

children.push(h2("Brand Personality"));
body("If Lavatera was a person, she'd be:");
children.push(body("If Lavatera was a person, she'd be:"));
["Feminine", "Elegant", "Soft", "Curated", "Romantic", "Intentional", "Understated luxury", "Pinterest girl", "The friend whose room always smells amazing"].forEach(t => children.push(bullet(t)));
children.push(body("Not:", { bold: true }));
["Loud", "Trend-chasing", "Flashy luxury", "Overly \"girly\"", "Cheap", "Fast fashion"].forEach(t => children.push(bullet(t)));
children.push(quote("Everything has been chosen carefully."));

children.push(h2("The Feeling"));
children.push(body("Forget products for a second. When someone discovers Lavatera, they should feel:"));
["Calm", "Soft", "Put together", "Elegant", "Feminine", "Cozy", "Intentional"].forEach(t => children.push(bullet(t)));
children.push(body("Not:", { bold: true }));
["Pressured", "Cheap", "Loud", "Trendy-for-the-sake-of-trendy"].forEach(t => children.push(bullet(t)));

children.push(h2("The Lavatera Girl"));
children.push(body("She isn't defined by her age. She's defined by her habits. She:"));
["Loves Pinterest", "Saves outfit inspiration", "Likes cafés", "Enjoys journaling", "Buys flowers \"just because\"", "Enjoys little luxuries", "Likes thoughtful gifts", "Enjoys getting ready slowly", "Wants her room to look beautiful", "Appreciates quality over quantity", "Isn't chasing every trend"].forEach(t => children.push(bullet(t)));
children.push(quote("She curates. She doesn't collect."));

children.push(h2("Brand Pillars"));
children.push(body("Everything posted should fit into one of these five pillars."));
children.push(h3("Pillar 1 — Style"));
children.push(body("Teach. Examples: 3 Ways to Style, How To, outfit ideas, hair ideas, bag styling."));
children.push(h3("Pillar 2 — Aesthetic Living"));
children.push(body("Show the lifestyle the products belong in. Examples: morning routine, coffee shop, books, desk setup, university girl, brunch. Products belong naturally, they aren't the whole point of the shot."));
children.push(h3("Pillar 3 — Gifting"));
children.push(body("Because the packaging deserves attention. Examples: birthday gifts, best-friend gifts, self-care packages, unboxing."));
children.push(h3("Pillar 4 — Product Love"));
children.push(body("The satisfying close-ups. Examples: satin shine, claw clip mechanism, packaging detail, fabric movement."));
children.push(h3("Pillar 5 — Community"));
children.push(body("Real customers, real reviews, real order packing, real behind-the-scenes."));

children.push(h2("Brand Values"));
children.push(h3("Intentional"));
children.push(body("Nothing is random. Every colour, every ribbon, every caption, every prop, everything has purpose."));
children.push(h3("Beautiful but Useful"));
children.push(body("Everything should solve a problem while looking beautiful."));
children.push(h3("Quality"));
children.push(body("Small collection. High standards. Never clutter."));
children.push(h3("Soft Luxury"));
children.push(body("Luxury doesn't have to shout."));

children.push(h2("Brand Voice"));
children.push(body("Instead of: \"LIMITED STOCK!! BUY NOW!!\" — we sound like: \"This print pairs beautifully with neutral outfits.\""));
children.push(body("Instead of: \"Best quality!!\" — we say: \"Crafted to become part of your everyday.\""));
children.push(body("One sounds like a marketplace. The other sounds like a lifestyle brand."));

children.push(h2("The Golden Rule"));
children.push(quote("Lavatera doesn't sell accessories. Lavatera helps women curate beautiful everyday moments."));
children.push(body("If a piece of content doesn't reinforce that idea, we don't publish it."));

children.push(h2("The Visual Philosophy"));
children.push(body("Every image should feel like someone quietly captured a beautiful moment. Not staged. Not overly polished. Not flashy. Just effortlessly beautiful."));

// COLOUR LANGUAGE - FIXED
children.push(h2("Colour Language"));
children.push(note("the original manual let sage, taupe, caramel, and chocolate drift into the palette. Brand colour and the neutral tones that naturally show up in photography are two different things, and mixing them let the identity expand by accident. Split below."));
children.push(h3("Brand Identity Colours — fixed, never substituted"));
["Rose Blush #EFC5BF", "Warm Paper #FBF6F0", "Dusty Terracotta #B86E60", "Deep Charcoal #1A0D0A"].forEach(t => children.push(bullet(t)));
children.push(body("These appear in the logo, packaging, Canva templates, the website, typography, and all brand graphics. They stay fixed."));
children.push(h3("Environmental Neutrals — supporting tones found naturally in photography"));
["Cream linen", "Light oak wood", "White ceramic", "Natural marble", "Soft beige textiles"].forEach(t => children.push(bullet(t)));
children.push(body("These exist to complement the products in a photo, not to redefine the brand. No sage, no caramel, no chocolate, no taupe, unless it appears naturally in a prop already in frame — it is never introduced as a background or wardrobe colour on purpose."));
children.push(body("Avoid entirely: bright red, neon, pure black backgrounds, harsh blue lighting, anything that reads cold."));

children.push(h2("The Lavatera Mood"));
children.push(quote("Lavatera feels like opening a beautifully wrapped gift on a quiet Sunday morning, sunlight coming through linen curtains, coffee beside you, soft music playing, while getting ready for brunch with your favourite people."));
children.push(body("Every image should fit that sentence."));

// SIGNATURE PROPS + PHONE RULE FIX
children.push(h2("Signature Props"));
children.push(body("These are the supporting cast. They should appear again and again so the visuals become instantly recognisable."));
children.push(h3("Textures"));
["Linen", "Cotton", "Silk", "Marble", "Ceramic", "Glass", "Light wood"].forEach(t => children.push(bullet(t)));
children.push(h3("Objects"));
["Hardcover books", "Coffee cups", "Neutral tote bags", "Fresh flowers", "Candles", "Pearls", "Gold jewellery", "Vintage trays", "Soft ribbons", "Notebooks", "Sunglasses"].forEach(t => children.push(bullet(t)));

children.push(h2("Technology Usage"));
children.push(note("the original rule banned phones outright, which breaks the marketing for two real product categories: phone charms and phone suction cups. Replaced with a rule that serves the story instead of fighting the product line."));
children.push(body("Technology should support the story, not dominate it."));
children.push(h3("Allowed"));
["Neutral-coloured smartphones when demonstrating phone charms or phone suction cups", "Laptops or tablets only when they naturally fit the scene (study desk, café, workspace)"].forEach(t => children.push(bullet(t)));
children.push(h3("Avoid, in future shoots going forward"));
["Brightly coloured phone cases that compete with the products", "Distracting notifications or visible personal information", "Screens that become the focal point instead of the accessory"].forEach(t => children.push(bullet(t)));
children.push(note("this applies to shoots going forward. It does not reverse the earlier decision to keep the purple phone case already appearing in existing product photography — that content stays as-is."));

// MUSE - FULLY CORRECTED
children.push(h2("The Lavatera Muse"));
children.push(note("this section replaces both the AI-stand-in version and the generic \"casting direction\" version from earlier drafts. Neither matched what was actually decided: this is you, real photography and real video, not a generated stand-in. The fix below is the final version."));
children.push(body("The Muse is you. Not a fictional AI-generated model, not a literal recreation of your daily life either, but you, shot consistently."));
children.push(body("What stays constant across every piece of content:", { bold: true }));
["The same facial features and body, even though the face itself is never shown on camera", "Consistent hands, posture, and body language across shots", "Consistent camera angles: from behind, over-the-shoulder, close on hands or hair, never a front-on face shot"].forEach(t => children.push(bullet(t)));
children.push(body("What's allowed to vary freely:", { bold: true }));
["Braids", "Locs", "Wigs or weave-ons", "A bun", "A hijab", "An afro, styled with a scarf or worn naturally"].forEach(t => children.push(bullet(t)));
children.push(body("It's the same person throughout. The variation is real, lived, and yours, not a diversity checklist run through an image generator. Recognisability comes from the consistent body, hands, and framing, not from a face on the page — which keeps the no-founder-face strategy intact rather than quietly replacing it with a generated one."));
children.push(body("AI use is supplementary, not the default. Real product photos and real how-to footage are the base. AI is only used to generate additional styling variations when there isn't capacity to physically shoot every version, and even then, the product itself is never altered, invented, or redesigned. See the Non-Negotiables below and the AI Rules in Part Five."));

children.push(h2("The Non-Negotiables"));
children.push(h3("Always"));
["Use your real product photos for Shopify, product pages, and close-up product posts.", "Use AI only for editorial inspiration, styling ideas, and lifestyle storytelling where real footage isn't possible yet.", "Keep scarf prints, colours, shapes, and product details true to the real items.", "Show styling that's physically achievable."].forEach(t => children.push(bullet(t)));
children.push(h3("Never"));
["Invent a new scarf print.", "Change the colour of a product.", "Add embellishments that don't exist.", "Make a product appear larger or smaller than it really is.", "Use AI images where customers expect to see the actual product.", "Show the Muse's face."].forEach(t => children.push(bullet(t)));

// CONTENT SERIES
children.push(h2("Content Series"));
children.push(note("these are content-type categories inside your existing 4-posts-a-week cadence, not additional posting obligations stacked on top of it. Use this table to decide what kind of post fills each week's four slots, it isn't six more series running in parallel."));
children.push(new Table({
  width: { size: 100, type: WidthType.PERCENTAGE },
  rows: [
    row([cell("Series", { header: true }), cell("Purpose", { header: true, width: { size: 50, type: WidthType.PERCENTAGE } })]),
    row([cell("The Style Files"), cell("Scarf and claw clip styling tutorials")]),
    row([cell("Wrapped With Love"), cell("Real order packing videos")]),
    row([cell("What's in Her Bag?"), cell("Lifestyle flatlays featuring Lavatera products")]),
    row([cell("One Product, Three Ways"), cell("Showcase versatility of a single item")]),
    row([cell("Little Luxuries"), cell("Feature a single product in a calm, editorial style")]),
    row([cell("Sunday Mood"), cell("Aesthetic lifestyle content with subtle product placement")]),
    row([cell("Curated Corners"), cell("Desk, vanity, or bedside styling")]),
    row([cell("The Gift Edit"), cell("Gift bundle inspiration using the packaging")]),
  ],
}));
children.push(new Paragraph({ text: "", spacing: { after: 150 } }));
children.push(body("Rotate through these series to fill the four weekly posting slots. Followers begin to recognise and expect them over time, which is the goal, not running all eight every week."));

// ============ PART TWO: CREATIVE SYSTEMS ============
children.push(part("PART TWO — CREATIVE SYSTEMS"));

children.push(h1("Chapter 2 — The Lavatera Prompt Library"));
children.push(body("Every prompt starts with the same foundation."));
children.push(h2("The Master Prompt"));
children.push(body("Luxury editorial lifestyle photography for Lavatera., a soft feminine accessories brand. Calm, intentional, Pinterest-worthy aesthetic. Natural morning sunlight through sheer linen curtains. Neutral cream, beige, champagne and soft blush colour palette. Minimal styling. Premium editorial composition. Soft shadows. High-end fashion magazine quality. Timeless elegance. Vertical composition (4:5 or 9:16 depending on platform). Products must exactly match the supplied product photograph in colour, print, proportions and construction. Do not alter, redesign or embellish the product. The product photo is the source of truth. The Muse's face is never shown; compose from behind, over-the-shoulder, or close on hands and hair only.", { italics: true }));
children.push(note("the closing sentence on the Muse's face is added here to keep every generated image consistent with the no-face decision. Every prompt family below inherits this master prompt, so it doesn't need repeating in each one, but any prompt describing a facial expression has been adjusted accordingly."));

children.push(h2("Prompt Family 1 — The Style Files"));
children.push(body("Create a Pinterest-worthy editorial image featuring the Lavatera Muse wearing the supplied silk scarf exactly as shown in the product photo as a classic triangle headscarf. Neutral cream linen outfit. Gold earrings. Calm, unhurried body language. Minimal background. Morning sunlight. Composed from behind or over-the-shoulder, face not shown. Luxury editorial photography. Leave negative space for \"STYLE FILE #001\".", { italics: true }));
children.push(body("Flow Animation: Gentle breeze moving the scarf. Hair moving naturally. Slow push-in camera. 3 seconds."));

children.push(h2("Prompt Family 2 — The Bag Girl"));
children.push(body("The Lavatera Muse walking through a café with a cream canvas tote bag. The supplied scarf tied around one handle exactly as shown in the product photo. Neutral outfit. Coffee in one hand. Soft sunlight. Elegant movement, shot from behind. Editorial photography.", { italics: true }));
children.push(body("Flow: Bag swings naturally. Scarf moves gently. Camera follows behind."));

children.push(h2("Prompt Family 3 — The Top"));
children.push(body("The Lavatera Muse styling the supplied scarf exactly as shown in the product photo into a bandeau top, shot from behind or the side, face out of frame. White linen trousers. Gold jewellery. Mediterranean-inspired architecture. Morning sunlight. Luxury editorial campaign.", { italics: true }));
children.push(body("Flow: Walking slowly. Wind. Camera orbit."));

children.push(h2("Prompt Family 4 — The Belt"));
children.push(body("The Lavatera Muse wearing cream trousers and threading the supplied scarf exactly as shown in the product photo through the belt loops as a waist accessory. Soft neutral palette. Minimal jewellery. Shot from the waist down or over-the-shoulder. Editorial fashion photography.", { italics: true }));
children.push(body("Flow: Hand adjusting scarf. Camera pans downward."));

children.push(h2("Prompt Family 5 — The Vanity"));
children.push(body("Beautiful cream vanity table. Hardcover books. Gold mirror. Fresh flowers. Candle. Perfume. The supplied Lavatera scarf folded elegantly beside jewellery. Soft morning sunlight. No Muse required.", { italics: true }));
children.push(body("This isn't selling. It's inspiring. Notice the scarf isn't even being \"sold,\" it's just part of a beautiful lifestyle."));

children.push(h2("Prompt Family 6 — What's in My Bag?"));
children.push(body("Flatlay of an open cream tote bag spilling out carefully arranged essentials: the supplied Lavatera scarf (exact print and colours), claw clip, compact mirror, notebook, lip gloss, sunglasses, earbuds, book, keys, all in a cohesive cream and blush palette. Editorial top-down photography with soft natural light.", { italics: true }));

children.push(h2("Prompt Family 7 — Desk Girl"));
children.push(body("University desk aesthetic. Laptop, notebook, coffee, fresh flowers, the supplied Lavatera claw clip holding papers, silk scarf tied around the water bottle. Cream aesthetic. Soft shadows.", { italics: true }));

children.push(h2("Prompt Family 8 — Café Girl"));
children.push(body("Window seat in a café. Coffee. Book. Cream blazer. The Lavatera Muse wearing the supplied scarf as a neck tie, shot from behind or in profile with face out of frame. Editorial lifestyle photography.", { italics: true }));

children.push(h2("Prompt Family 9 — Airport Girl"));
children.push(body("Airport lounge. Neutral suitcase. Cream trench coat. Scarf tied around luggage handle. Soft luxury travel aesthetic.", { italics: true }));

children.push(h2("Prompt Family 10 — Gift Edit"));
children.push(body("Beautiful gift unboxing scene featuring authentic Lavatera packaging with the supplied product exactly matching the reference photo. Cream ribbon, dried flowers, handwritten gift tag, candlelight, premium editorial styling.", { italics: true }));

children.push(h2("The Prompt Variables"));
children.push(body("Instead of rewriting prompts, swap variables."));
children.push(h3("Scarf Print"));
["Cherry Blossom", "Greek Key", "Blue Ornate", "Floral Pink", "Leopard", "etc."].forEach(t => children.push(bullet(t)));
children.push(h3("Style"));
["Headscarf", "Bag Charm", "Belt", "Bandeau", "Neck Tie", "Ponytail Wrap"].forEach(t => children.push(bullet(t)));
children.push(h3("Location"));
["Café", "Library", "Bedroom", "Vanity", "Airport", "Picnic", "Bookstore"].forEach(t => children.push(bullet(t)));
children.push(h3("Season"));
["Spring", "Rainy Day", "Summer", "Holiday", "Back to School"].forEach(t => children.push(bullet(t)));
children.push(body("10 prompt families x multiple styling methods x multiple locations x multiple scarf prints gives hundreds of unique combinations without starting from scratch."));

children.push(h2("Hybrid Composition"));
children.push(body("Rather than relying on AI to guess the products, work with hybrid compositions whenever possible:"));
["Use the real product photo of the scarf as the hero element.", "Generate the editorial environment (café, bedroom, vanity, airport lounge) around it.", "Use AI to create supporting visuals like the environment, lighting, and lifestyle scene, not to recreate the product itself."].forEach(t => children.push(bullet(t)));
children.push(body("This keeps the marketing visually rich while ensuring customers always see the genuine product they'll receive."));

// ART DIRECTION
children.push(h1("Chapter 3 — The Lavatera Art Direction Guide"));
children.push(body("The question every image must answer:"));
children.push(quote("Does this look like a moment someone wishes they were living?"));
children.push(body("If yes, it belongs on the feed."));

children.push(h2("Lighting"));
children.push(h3("Always"));
["Soft morning sunlight", "Warm afternoon light", "Window light", "Gentle shadows", "Slight glow"].forEach(t => children.push(bullet(t)));
children.push(h3("Never"));
["Ring light", "Flash", "Harsh sunlight", "Blue light", "Dark rooms"].forEach(t => children.push(bullet(t)));

children.push(h2("Backgrounds"));
children.push(h3("Preferred"));
["Linen bedding", "Marble countertop", "Light wood table", "Cream wall", "Neutral café", "Window seat", "Soft curtains"].forEach(t => children.push(bullet(t)));
children.push(h3("Avoid"));
["Bright coloured walls", "Busy cafés", "Random bedrooms", "Messy desks", "Plastic furniture"].forEach(t => children.push(bullet(t)));

children.push(h2("Camera Angles"));
["Hero — 45°, editorial", "Flatlay — 90°, top-down", "Lifestyle — eye level", "Detail — macro, close-up", "Storytelling — over-the-shoulder"].forEach(t => children.push(bullet(t)));
children.push(body("No weird angles. No fisheye. No Dutch tilt."));

children.push(h2("Negative Space"));
children.push(body("Luxury brands leave room to breathe. The feed should never feel crowded. Leave empty space, it makes products feel expensive."));

children.push(h2("Textures"));
children.push(body("Every image should include at least one natural texture: linen, cotton, silk, ceramic, wood, marble, glass, paper, leather. Never plastic."));

children.push(h2("Wardrobe Guide"));
children.push(body("The Muse doesn't wear clothes that compete with the accessories."));
children.push(h3("Palette"));
["White", "Cream", "Beige", "Taupe (in wardrobe only, per the palette rule above)", "Chocolate (in wardrobe only, per the palette rule above)", "Soft denim", "Muted olive", "Black (occasionally)"].forEach(t => children.push(bullet(t)));
children.push(h3("Avoid"));
["Neon", "Busy florals", "Large logos", "Loud prints", "Athletic wear (unless it's a specific concept)"].forEach(t => children.push(bullet(t)));

children.push(h2("Body Language"));
children.push(note("the original called this section \"Facial Expressions\" and listed things like soft smile and looking away. Since the Muse's face is never shown, this is rewritten around hands, posture, and gesture instead."));
["Hands adjusting a scarf or clip, unhurried", "A relaxed hand around a coffee cup", "Fingers reaching to smell fresh flowers", "A slow page turn", "A still, settled posture, as if caught mid-moment rather than posed"].forEach(t => children.push(bullet(t)));
children.push(body("Avoid anything exaggerated or performative, the same standard that applied to expressions before now applies to gesture and posture."));

children.push(h2("Movement"));
children.push(body("Everything should move slowly."));
["Hair catches the breeze.", "Scarf flutters gently.", "Coffee steam rises.", "Curtain sways.", "Candle flickers.", "Turning a page.", "Walking naturally.", "Bag swings."].forEach(t => children.push(bullet(t)));
children.push(body("Avoid: dancing trends, jump cuts every second, fast zooms, excessive camera shake."));

children.push(h2("Editing Style"));
["Exposure: slightly bright", "Contrast: low", "Saturation: slightly reduced", "Temperature: warm", "Grain: very subtle", "Sharpness: moderate", "Highlights: soft"].forEach(t => children.push(bullet(t)));
children.push(body("The result should feel timeless rather than overly filtered."));

children.push(h2("The Lavatera World — Recurring Sets"));
children.push(h3("Set 1 — The Bedroom")); children.push(body("Cream duvet, books, flowers, window, morning light."));
children.push(h3("Set 2 — The Café")); children.push(body("Window seat, latte, notebook, scarf on handbag."));
children.push(h3("Set 3 — The Vanity")); children.push(body("Mirror, perfume, jewellery, candle, flowers."));
children.push(h3("Set 4 — The University Library")); children.push(body("Notebook, laptop, water bottle, claw clip, scarf."));
children.push(h3("Set 5 — The Weekend Market")); children.push(body("Fresh flowers, canvas tote, scarf tied to the handle, natural light."));
children.push(h3("Set 6 — The Airport Lounge")); children.push(body("Neutral luggage, passport, coffee, travel scarf."));
children.push(h3("Set 7 — The Boutique Hotel")); children.push(body("Soft robe, window, breakfast tray, silk scarf. Luxury without excess."));

children.push(h2("The Lavatera Test"));
children.push(body("Before any image is approved, ask these seven questions:"));
["Does the product exactly match the real product?", "Would someone save this to Pinterest?", "Does it feel calm rather than chaotic?", "Are the accessories the hero, not the background?", "Would this still look beautiful in two years?", "Does it fit the \"Curate Your Aesthetics\" promise?", "Would I proudly put this on the homepage of the website?"].forEach(t => children.push(bullet(t)));
children.push(body("If all seven are yes, it passes."));

children.push(h2("The Signature Motif"));
children.push(body("A subtle recurring element across almost every editorial image, not a watermark or a logo in the corner. For Lavatera, this is a soft cream ribbon: tied around packaging, around a bouquet, peeking out of a handbag, holding a handwritten note, wrapped around a journal. It doesn't need to appear in every single image, but often enough that it becomes part of the visual identity, the way Tiffany is associated with its blue box."));

// STORYBOARD LIBRARY
children.push(h1("Chapter 4 — The Lavatera Storyboard Library"));
children.push(body("People scroll. You have roughly 2 seconds to make them stop, not because of the product, because of the story. Every Reel follows: HOOK → BEAUTY → VALUE → DESIRE → CTA."));

children.push(h2("Storyboard 001 — The Style Files"));
children.push(body("Runtime: 12–18 seconds."));
children.push(body("Scene 1 (0–2 sec), the hook: a beautifully wrapped Lavatera package resting on a cream linen bed. Morning sunlight. On-screen text: STYLE FILE #001 or 3 Ways to Style This Scarf."));
children.push(body("Scene 2: package opens. Close-up. Ribbon untied. Slow motion."));
children.push(body("Scene 3: real product, exact product photo, large, beautiful, nothing distracting."));
children.push(body("Scene 4: Style #1 — Bag Handle."));
children.push(body("Scene 5: Style #2 — Head Scarf."));
children.push(body("Scene 6: Style #3 — Belt."));
children.push(body("Scene 7, ending: scarf folded, back into Lavatera packaging, logo. CTA: Which look is your favourite? Repeat for every scarf."));

children.push(h2("Storyboard 002 — One Product, Three Personalities"));
children.push(body("Hook: Which one are you? Scene 1: the scarf. Scene 2: Café Girl. Scene 3: Book Girl. Scene 4: Travel Girl. Same scarf, different styling."));

children.push(h2("Storyboard 003 — What's In My Bag?"));
children.push(body("Hook: What's inside her bag? Scene 1: beautiful handbag. Scene 2: everything spills out slowly (phone charm, notebook, lip gloss, book, scarf, claw clip, mirror, AirPods). Scene 3: close-ups. Scene 4: everything goes back, oddly satisfying."));

children.push(h2("Storyboard 004 — Before & After"));
children.push(body("Hook: Your bag before... Plain tote → scarf tied → luxury. Simple. Same concept works for hair, outfit, bottle, cup, gift, packaging."));

children.push(h2("Storyboard 005 — Get Ready With Me"));
children.push(body("Not influencer style, editorial style. Morning, curtains, coffee, hair, scarf, claw clip, jewellery, leaving home. Very calm. Shot per the Muse framing rules above, no face."));

children.push(h2("Storyboard 006 — Pack An Order"));
children.push(body("Real footage only, never AI. Sequence: order comes in → picking product → wrapping → ribbon → sticker → finished parcel. Very satisfying."));

children.push(h2("Storyboard 007 — Pinterest Inspired"));
children.push(body("Hook: Saved this from Pinterest... → recreate → using Lavatera."));

children.push(h2("Storyboard 008 — Tiny Luxuries"));
children.push(body("Hook: Little things that make life prettier. Then quick shots of scarf, claw clip, candle, mirror, notebook, flowers, coffee. No selling, just emotion."));

children.push(h2("Storyboard 009 — The Gift Edit"));
children.push(body("Hook: If I wanted to make my best friend smile... → choose products → arrange → wrap → finished gift."));

children.push(h2("Storyboard 010 — ASMR"));
children.push(body("No music, just sounds: ribbon, paper, fabric, claw clip, scarf, box, tape. People love this."));

children.push(h2("Shows, Not Random Posts"));
children.push(body("Netflix doesn't release random episodes, they create shows. Lavatera should do the same, on a rotation inside the existing 4-posts-a-week cadence:"));
["Show 1 — The Style Files", "Show 2 — Wrapped With Love (packing orders)", "Show 3 — Little Luxuries (lifestyle)", "Show 4 — What's In Her Bag? (twice monthly)", "Show 5 — Curated Corners (monthly: desk, bedroom, vanity)", "Show 6 — One Product, Three Ways"].forEach(t => children.push(bullet(t)));
children.push(body("Followers begin expecting your content. They recognise it. They wait for it."));

children.push(h2("The Opening 2 Seconds — Five Signature Hooks"));
children.push(body("Hook 1 — The Ribbon Reveal: a cream ribbon slowly unties, cut to the product."));
children.push(body("Hook 2 — The Tote Spill: a neutral tote bag tips over, beautiful essentials spill out."));
children.push(body("Hook 3 — The Flat Lay Drop: hands gently place the featured product into a styled flat lay."));
children.push(body("Hook 4 — The Morning Window: curtains move softly, sunlight falls across the product."));
children.push(body("Hook 5 — The Handwritten Note: a handwritten card reads \"Curate Your Aesthetics,\" camera slides to reveal the product beside it."));

children.push(h2("The Lavatera Pause"));
children.push(body("Not every second needs movement. Luxury brands often linger on a beautiful shot for a beat. That pause gives the viewer time to appreciate the product and creates a calmer, more premium feel."));

// ============ PART THREE: CONTENT PRODUCTION ============
children.push(part("PART THREE — CONTENT PRODUCTION"));

children.push(h1("Chapter 5 — The Content Production Playbook"));
children.push(quote("We never create one piece of content. We create one campaign. One product = an entire week's worth of content."));

children.push(h2("Example: The Cherry Blossom Scarf, One Week"));
children.push(body("Most brands do: product photo, caption, done. Lavatera does this instead:"));
children.push(h3("Monday — The Hero Reel")); children.push(body("\"3 Ways to Style the Cherry Blossom Scarf.\" AI editorial opener (3 sec) → Styling 1 → Styling 2 → Styling 3 → beautiful ending shot. Platforms: Instagram, TikTok, Facebook Reels, Pinterest Idea Pin."));
children.push(h3("Tuesday — Carousel")); children.push(body("Slide 1: scarf folded beautifully. Slide 2: bag styling. Slide 3: head styling. Slide 4: belt styling. Slide 5: close-up of the print. CTA: Which would you wear first?"));
children.push(h3("Wednesday — Stories")); children.push(body("Poll: Which style are you? Bag Girl / Hair Girl / Belt Girl. Then link sticker, then behind the scenes, then packaging."));
children.push(h3("Thursday — Pinterest")); children.push(body("One long infographic: \"5 Ways to Style a Silk Scarf.\" This can bring traffic months or years later since people actively search Pinterest."));
children.push(h3("Friday — Lifestyle Reel")); children.push(body("Coffee shop, book, bag, scarf tied on handle. No selling, just vibes."));
children.push(h3("Saturday — Flatlay")); children.push(body("Notebook, coffee, flowers, scarf. Caption: Weekend essentials."));
children.push(h3("Sunday — Packaging Reel")); children.push(body("Real footage. The exact scarf being packed."));
children.push(body("One scarf. Seven days."));

children.push(h2("The Production Pipeline"));
children.push(body("Instead of creating posts daily, batch the work."));
["Step 1: choose this week's product.", "Step 2: generate AI images, about 6-10.", "Step 3: send selected images to Flow, generate 3-5 second clips.", "Step 4: film only what's impossible for AI (real packaging, real texture, real folding, real product handling, real order packing).", "Step 5: edit everything in CapCut."].forEach(t => children.push(bullet(t)));

children.push(h2("Monthly Production Day"));
children.push(note("this describes how one focused working session can be structured, it isn't a daily posting requirement. Posting stays at 4 feed posts a week."));
children.push(h3("Morning")); ["Plan the month's featured products.", "Generate AI editorial images.", "Queue Flow animations."].forEach(t => children.push(bullet(t)));
children.push(h3("Afternoon")); ["Photograph or film real product close-ups, packaging, and new arrivals.", "Record authentic behind-the-scenes clips."].forEach(t => children.push(bullet(t)));
children.push(h3("Evening")); ["Edit and schedule posts.", "Prepare Stories and Pinterest pins."].forEach(t => children.push(bullet(t)));
children.push(body("Batching tasks reduces the mental load of switching between planning, creating, editing, and posting."));

children.push(h2("The 70-20-10 Rule"));
children.push(h3("70% Inspire")); children.push(body("Save-worthy content: outfit ideas, styling tutorials, aesthetic routines, mood boards, flatlays."));
children.push(h3("20% Educate")); children.push(body("Answer buying questions: How big is it? How do I style it? How strong is the claw clip? What's included? Packaging."));
children.push(h3("10% Sell")); children.push(body("Direct product pushes: new arrival, limited batch, restock, bundle, sale."));
children.push(body("If every post is trying to sell, people stop paying attention. Inspiration and education build the trust that makes selling feel natural."));

children.push(h2("The \"Never Run Out of Ideas\" Formula"));
children.push(body("Instead of thinking \"I already posted the scarf,\" ask: how can I show it differently?"));
["Teach it.", "Compare it.", "Style it.", "Gift it.", "Pack it.", "Travel with it.", "Pair it.", "Photograph it.", "Feature it in a routine.", "Show customer use."].forEach(t => children.push(bullet(t)));
children.push(body("The same product becomes dozens of distinct pieces of content."));

children.push(h2("The Weekly Workflow"));
children.push(note("as above, this is the internal working rhythm behind the scenes, not four separate posting days on top of the four weekly feed posts."));
children.push(body("Monday (1-2 hrs): generate AI images, create Flow clips, draft captions."));
children.push(body("Tuesday (1 hr): edit and schedule Reels, carousels, Pinterest content."));
children.push(body("Wednesday (30-45 min): film any real packaging or product footage."));
children.push(body("Thursday (30 min): schedule Stories, WhatsApp Status, Snapchat."));
children.push(body("Friday (30 min): reply to comments and DMs, review performance, note ideas for next week."));

children.push(h2("Searchable Content"));
children.push(body("Rather than only creating content about products, build content people are already searching for:"));
["\"How to style a silk scarf with braids\"", "\"How to tie a scarf on a handbag\"", "\"Cute claw clip hairstyles\"", "\"Gift ideas for your best friend in Nigeria\"", "\"Pinterest accessories aesthetic\""].forEach(t => children.push(bullet(t)));
children.push(body("If Lavatera consistently creates content around those topics, it isn't just posting, it's answering questions people are already asking. That gives content a much longer lifespan than trend-based posts."));

// HERO PRODUCT - FIXED, RULE OF 100 - FIXED
children.push(h2("The Monthly Hero Product System"));
children.push(note("the original version assigned specific products to specific months (August, September...), which expires the moment the calendar doesn't match reality. Replaced with an evergreen selection system."));
children.push(body("Each month, choose one hero product based on:"));
["New arrivals", "Seasonal relevance", "Inventory depth", "Best seller", "Current campaign", "Customer demand"].forEach(t => children.push(bullet(t)));
children.push(body("That hero product appears most often in tutorials, lifestyle shots, Stories, and Pinterest content that month. Customers remember one standout product far more easily than twenty competing for attention. The current month's actual hero product is decided separately, in the monthly review, not fixed in this manual."));

children.push(h2("The Evergreen Content Library"));
children.push(note("the original called for 100 pieces of content as a target number. The number was arbitrary and risked becoming filler for its own sake. Replaced with a question-driven library, the same underlying goal without the pressure to hit a count."));
children.push(body("The real goal isn't to make 100 pieces. The goal is to own every important customer question."));
children.push(h3("Scarves")); ["Head styling", "Bag styling", "Belt styling", "Neck styling", "Hair styling", "Outfit pairing", "Care", "Storage"].forEach(t => children.push(bullet(t)));
children.push(h3("Claw Clips")); ["Thick hair", "Thin hair", "Half-up styles", "Bun styles", "Everyday wear", "Care tips"].forEach(t => children.push(bullet(t)));
children.push(h3("Phone Charms")); ["Installation", "Styling ideas", "Matching aesthetics"].forEach(t => children.push(bullet(t)));
children.push(body("Expand the library only when a new tutorial genuinely adds value. Quality always outweighs quantity."));

// ============ PART FOUR: GROWTH & STRATEGY ============
children.push(part("PART FOUR — GROWTH & STRATEGY"));

children.push(h1("Chapter 6 — The Lavatera Growth Engine"));
children.push(quote("That aesthetic accessories brand I keep seeing everywhere — not because you're posting constantly, because you're posting intentionally."));

children.push(h2("The Marketing Funnel"));
children.push(body("Not every piece of content should try to make a sale. People buy in stages."));
children.push(new Table({
  width: { size: 100, type: WidthType.PERCENTAGE },
  rows: [
    row([cell("Stage", { header: true }), cell("Customer's Thought", { header: true }), cell("Content Type", { header: true, width: { size: 40, type: WidthType.PERCENTAGE } })]),
    row([cell("Discover"), cell("\"Who is Lavatera?\""), cell("Aesthetic Reels, Pinterest visuals, lifestyle content")]),
    row([cell("Engage"), cell("\"I like this.\""), cell("Styling tips, polls, carousels, Stories")]),
    row([cell("Trust"), cell("\"This seems like a real business.\""), cell("Packaging, behind the scenes, reviews, FAQs")]),
    row([cell("Buy"), cell("\"I'm ready.\""), cell("Product showcases, bundles, limited batch announcements")]),
    row([cell("Return"), cell("\"I want another one.\""), cell("New styling ideas, loyalty surprises, seasonal collections")]),
  ],
}));
children.push(new Paragraph({ text: "", spacing: { after: 150 } }));
children.push(body("Most small businesses only create content for the Buy stage. Build all five."));

children.push(h2("The 40-40-20 Rule"));
children.push(h3("40% Inspire")); children.push(body("Content people save: outfit inspiration, flatlays, \"what's in my bag,\" mood boards. Goal: saves and shares."));
children.push(h3("40% Teach")); children.push(body("Content people search for: how to tie a scarf, how to style a claw clip, gift ideas, outfit formulas. Goal: reach new audiences through search."));
children.push(h3("20% Sell")); children.push(body("Direct product content: new arrivals, restocks, limited quantities, bundles. Goal: conversions."));

children.push(h2("The Save, Share, and Comment Formulas"));
children.push(body("The Save Formula: before posting, ask \"would someone save this for later?\" Checklists, tutorials, outfit formulas, gift guides, styling ideas, and comparison posts usually perform well."));
children.push(body("The Share Formula: people share content that says something about them (\"this is so me,\" \"this reminded me of you\"). Ideas: which aesthetic are you, what's in your bag, pick your favourite, soft girl vs. clean girl, which scarf would you steal."));
children.push(body("The Comment Formula: don't end captions with \"buy now.\" Ask instead: which look would you wear? Coffee date or brunch? Which colour is your favourite? Where would you style this? Team claw clip or team scarf? Simple questions lower the barrier to engagement."));

children.push(h2("Platform Roles"));
["Instagram — your digital storefront: curated, polished, intentional.", "TikTok — discovery: personality, tutorials, behind-the-scenes.", "Pinterest — search engine: long-term traffic, evergreen content.", "Facebook — community and trust, especially local audiences and shared albums.", "WhatsApp — conversion: Status updates, opted-in broadcast lists, quick replies."].forEach(t => children.push(bullet(t)));

children.push(h2("The Content Ecosystem — One Product, Every Channel"));
children.push(body("Example: Cherry Blossom Scarf."));
["Monday — Reel: 3 Ways to Style", "Tuesday — Carousel: styling guide", "Wednesday — Story: poll", "Thursday — Pinterest Pin: \"5 Ways to Wear a Silk Scarf\"", "Friday — WhatsApp Status: close-up with price", "Saturday — TikTok: behind the scenes", "Sunday — Facebook Album: product + lifestyle images"].forEach(t => children.push(bullet(t)));
children.push(body("One product fuels content across every channel without feeling repetitive, because each platform serves a different purpose."));

children.push(h2("The KPI Dashboard"));
children.push(body("Track what actually grows the business, not vanity metrics."));
["Awareness — reach, views, profile visits", "Interest — saves, shares, follows", "Trust — DMs, website taps, replies to Stories", "Sales — Shopify sessions, add-to-cart rate, conversion rate, orders, average order value"].forEach(t => children.push(bullet(t)));
children.push(body("Every month, ask: which content moved people to the next stage? That's more useful than asking which Reel got the most views."));

children.push(h2("The Monthly Review"));
["Top 5 Reels — why did they work?", "Top 5 Carousels — what did people save?", "Best Story — what generated replies?", "Best Product — which item attracted the most attention?", "Biggest Lesson — what's one thing to repeat next month?"].forEach(t => children.push(bullet(t)));
children.push(body("Over time, strategy becomes driven by evidence rather than guesses. This is also where the current month's actual hero product gets chosen, per the evergreen system above."));

children.push(h2("The Growth Flywheel"));
children.push(quote("Beautiful, searchable content → people save and share it → new people discover the brand → they follow for more styling ideas → they begin to trust the brand through consistent packaging and behind-the-scenes content → they buy → they post or recommend it → that creates new content and brings in more people."));
children.push(body("The product isn't the beginning of the flywheel. Content is."));

// BRAND OPERATING SYSTEM
children.push(h1("Chapter 7 — The Brand Operating System"));
children.push(body("Think of Apple, or Rhode, or Glossier. If tomorrow their founder disappeared for six months, their content would still look exactly the same. That's because they have systems. Every piece of content should answer one question: not \"what are we posting today,\" but \"which system are we running today?\""));

children.push(h2("System 1 — The Education System")); children.push(body("Purpose: teach. Examples: how to style a scarf, how to tie a scarf, how to wear claw clips, gift ideas, outfit formulas, hair tutorials. Goal: become the page people save."));
children.push(h2("System 2 — The Desire System")); children.push(body("Purpose: make people imagine themselves owning it. Examples: coffee shops, airport, books, flowers, picnic, brunch, vanity, morning routine. Goal: \"I need this.\""));
children.push(h2("System 3 — The Trust System")); children.push(body("The most underrated. Real footage, real products, real packaging, real orders, real behind-the-scenes, real customer messages. Goal: reduce purchase anxiety."));
children.push(h2("System 4 — The Community System")); children.push(body("Polls, questions, Story replies, UGC, customer styling, comment conversations. Goal: followers become friends."));
children.push(h2("System 5 — The Conversion System")); children.push(body("Where selling happens: bundles, limited stock, restocks, new arrivals, holiday edits, gift guides. Goal: sales. Notice selling is only one of five systems."));

children.push(h2("The 24-Hour Rule"));
children.push(body("Every piece of content should continue working after you've gone to sleep. Ask: can someone discover this next week, save this next month, search for this next year? If yes, make it. If it's only funny because of today's trend, skip it."));

children.push(h2("The Search Strategy"));
children.push(body("Create content around customer questions, not products. Instead of \"Cherry Blossom Scarf,\" think:"));
["How to wear a silk scarf with braids", "Cute hairstyles with claw clips", "Ways to decorate your handbag", "How to make simple outfits look expensive", "Accessories that elevate neutral outfits", "Gift ideas under a set budget", "Packing for a weekend trip", "University essentials", "Office desk essentials", "Coffee date outfit accessories"].forEach(t => children.push(bullet(t)));
children.push(body("The product becomes the answer, not the topic."));

children.push(h2("The Content Vault"));
children.push(body("Organise content by purpose, not by date:"));
["Scarves — Tutorials, Lifestyle, Flatlays, Flow Clips, Product Photos, Covers", "Claw Clips", "Phone Charms", "Packaging", "Pinterest", "Stories", "Reviews", "Behind the Scenes", "Seasonal"].forEach(t => children.push(bullet(t)));

children.push(h2("The CEO Dashboard"));
children.push(body("Every Monday morning, before creating anything, answer:"));
["What product are we focusing on this week?", "Which customer question are we answering?", "Which content pillar are we using?", "What emotion should people feel? (Calm, excited, inspired, confident, curious.)", "What action do we want? (Save, share, comment, click, buy.)"].forEach(t => children.push(bullet(t)));

children.push(h2("The Brand Filter"));
children.push(body("Before posting anything:"));
["Is it beautiful?", "Is it useful?", "Is it searchable?", "Does it feel premium?", "Is the product accurate?", "Does it fit our colour palette?", "Would I save this?", "Would I send this to a friend?", "Would this still fit Lavatera in three years?"].forEach(t => children.push(bullet(t)));
children.push(body("If one answer is no, revise it before posting."));

// ============ PART FIVE: PRODUCTION TOOLS ============
children.push(part("PART FIVE — PRODUCTION TOOLS"));

children.push(h1("Chapter 8 — The AI Production Studio"));
children.push(body("Imagine the business as if it had an in-house creative agency. Instead of hiring employees, each AI is assigned a department."));

children.push(h2("Creative Director — ChatGPT")); children.push(body("Campaign ideas, brand strategy, content calendar, Reel storyboards, caption writing, Pinterest strategy, marketing, product launches, customer psychology, prompt writing, offer strategy, growth planning."));
children.push(h2("Consumer Insights Department — Gemini")); children.push(body("Research only. Weekly question: what are Gen Z girls searching for this week about scarves, claw clips, aesthetic accessories, gifting, and Pinterest fashion? Which searches are increasing? Which keywords should Lavatera target?"));
children.push(h2("Cinematography Department — Flow")); children.push(body("Receives images, nothing else. Its job is movement, not storytelling: camera push, hair movement, curtains, coffee steam, walking, ribbon, wind, fabric. Very subtle, never dramatic."));
children.push(h2("Design Department — Canva")); children.push(body("Carousels, Pinterest Pins, Instagram Stories, Facebook Albums, flyers, announcements, highlight covers, templates. Never redesign from scratch."));
children.push(h2("Editing Department — CapCut")); children.push(body("Music, captions, transitions, zoom, speed, timing, text. Never heavy effects, never flashy transitions. Luxury editing is invisible."));
children.push(h2("Commerce Department — Shopify")); children.push(body("Everything ends here. Instagram isn't the business, TikTok isn't the business, Shopify is the business. Social media rents attention, Shopify owns customers. Every post should eventually point here."));
children.push(h2("Publishing Department — Meta Business Suite")); children.push(body("Scheduling, insights, comments, cross-posting, planning. Nothing should be manually uploaded if it can be scheduled."));
children.push(h2("Inspiration Department — Pinterest")); children.push(body("Not for posting, for collecting inspiration: photography, outfits, hair, coffee shops, flatlays, packaging, flowers, minimal interiors. Not copying, training the eye."));

children.push(h2("The Production Pipeline"));
["Step 1 — Trend Research (Gemini): output, e.g. \"people are searching how to style scarves on handbags.\"", "Step 2 — Creative Strategy (ChatGPT): creates campaign, storyboard, caption, CTA, hook, prompt.", "Step 3 — Generate Images (Image AI): produces editorial stills.", "Step 4 — Animate (Flow): produces 3-second clips.", "Step 5 — Edit (CapCut): music, text, timing.", "Step 6 — Create Carousel (Canva).", "Step 7 — Schedule (Meta).", "Step 8 — Publish (Instagram, TikTok, Facebook, Pinterest, WhatsApp, Snapchat)."].forEach(t => children.push(bullet(t)));

children.push(h2("The Golden Workflow"));
children.push(note("this is the internal task rhythm for production work, distinct from the 4-posts-a-week feed cadence already committed to."));
["Monday — Research", "Tuesday — Generate", "Wednesday — Edit", "Thursday — Schedule", "Friday — Engage", "Saturday — Film", "Sunday — Review"].forEach(t => children.push(bullet(t)));

children.push(h2("AI Rules"));
children.push(note("AI use here is supplementary to real photography and video, not the default production method. See the Muse section in Part One for how this applies to styling content specifically."));
children.push(h3("AI Can")); ["Create concepts", "Create environments", "Suggest outfits", "Generate backgrounds", "Generate inspiration", "Generate movement", "Help write captions", "Help write hooks", "Organise content"].forEach(t => children.push(bullet(t)));
children.push(h3("AI Cannot")); ["Change products", "Invent colours", "Fake reviews", "Fake orders", "Fake customers", "Fake packaging", "Fake testimonials", "Pretend something is handmade if it isn't", "Show the Muse's face"].forEach(t => children.push(bullet(t)));
children.push(body("Trust is worth more than convenience."));

children.push(h2("The Prompt Formula"));
children.push(body("Every image prompt follows the same structure:"));
children.push(body("[Brand Identity] + [Muse] + [Product Reference] + [Styling Method] + [Environment] + [Lighting] + [Camera Angle] + [Mood] + [Output Purpose] + [Product Accuracy Rules]", { italics: true }));
children.push(body("Example: Lavatera editorial aesthetic + Lavatera Muse, face not shown + supplied Cherry Blossom scarf + tied on a cream tote bag + Parisian-inspired café + warm morning sunlight + over-the-shoulder shot + calm and feminine mood + Instagram Reel cover + keep the scarf print, colours, proportions, and construction exactly as shown in the reference product photo.", { italics: true }));

children.push(h2("The Content Factory"));
children.push(body("Input: one scarf. Factory: ChatGPT → prompt → image → Flow → CapCut → Canva → Meta. Output: 1 Reel, 1 TikTok, 1 carousel, 1 Pinterest Pin, 3 Stories, 1 WhatsApp Status, 1 Facebook Album, 1 blog idea, 1 email idea, 1 Shopify lifestyle image. One product, ten assets."));

children.push(h2("The CEO Rule"));
children.push(body("Spend as little time as possible creating. Spend as much time as possible deciding. The job isn't to become the photographer, editor, copywriter, designer, strategist, and analyst all at once. The job is to decide: which product are we highlighting, which customer problem are we solving, which feeling are we creating. The systems and tools handle the execution."));

// ============ PART SIX: CUSTOMER EXPERIENCE ============
children.push(part("PART SIX — CUSTOMER EXPERIENCE"));

children.push(h1("Chapter 9 — The Customer Journey"));
children.push(quote("Every interaction should answer one question: how do we make this moment feel a little more beautiful? Not expensive, not extravagant, just thoughtful."));

children.push(h2("Stage 1 — Discovery")); children.push(body("Someone finds Lavatera through a Reel, TikTok, Pinterest, Facebook, a friend's Story, or WhatsApp Status. They know nothing yet. The only job here is to stop the scroll, not sell. Within five seconds they should understand: feminine, elegant, curated, trustworthy, different. Not \"what does this page even sell?\""));
children.push(h2("Stage 2 — Curiosity")); children.push(body("They tap the profile. Within 15 seconds the feed should answer: what is Lavatera, who is it for, what do they sell, why should I care? Profile checklist: clean logo, clear short memorable bio, highlights for Packaging, Reviews, How To Style, FAQs, Shop, Gift Ideas."));
children.push(h2("Stage 3 — Consideration")); children.push(body("\"Is this legit?\" Answered by content: packaging videos, real products, tutorials, behind the scenes, customer comments. No pressure, just reassurance."));
children.push(h2("Stage 4 — Purchase")); children.push(body("Should feel easy, no confusion, no unnecessary back-and-forth. The customer should quickly understand price, delivery, payment, what's included, packaging, estimated dispatch."));
children.push(h2("Stage 5 — Waiting")); children.push(body("Many businesses disappear here. Don't. Simple updates reduce anxiety: order confirmed → packing today → your order is on the way → expected delivery."));
children.push(h2("Stage 6 — Delivery")); children.push(body("The biggest emotional moment. Ribbon, tissue, thank-you card, scent, sticker, presentation, all matter. This is the moment people photograph."));
children.push(h2("Stage 7 — After Opening")); children.push(body("A small styling card inside the package (\"Three Ways to Style Your Scarf\") or a QR code leading to style tutorials, a care guide, gift ideas. This bridges the purchase and the content they keep seeing online."));
children.push(h2("Stage 8 — The First Week")); children.push(body("Help the customer naturally want to use the product: \"how I styled mine today,\" invite them to tag Lavatera, feature customer styling with permission."));
children.push(h2("Stage 9 — The Second Purchase")); children.push(body("A returning customer is valuable. Keep providing value, new styling tutorials, seasonal ideas, gift inspiration, rather than immediately pushing another sale. The next purchase should feel like a continuation."));

children.push(h2("The Emotion Map"));
children.push(new Table({
  width: { size: 100, type: WidthType.PERCENTAGE },
  rows: [
    row([cell("Stage", { header: true }), cell("Emotion", { header: true })]),
    row([cell("Discover"), cell("Curiosity")]),
    row([cell("Browse"), cell("Inspiration")]),
    row([cell("Follow"), cell("Trust")]),
    row([cell("Buy"), cell("Excitement")]),
    row([cell("Wait"), cell("Anticipation")]),
    row([cell("Receive"), cell("Delight")]),
    row([cell("Use"), cell("Confidence")]),
    row([cell("Return"), cell("Belonging")]),
  ],
}));
children.push(new Paragraph({ text: "", spacing: { after: 150 } }));
children.push(body("Notice none of those emotions are \"Discount.\""));

children.push(h2("Signature Moments"));
children.push(body("The Ribbon Moment: untying the cream ribbon."));
children.push(body("The Tissue Reveal: seeing the carefully wrapped product."));
children.push(body("The Styling Card: a beautiful keepsake instead of disposable packaging."));
children.push(body("The Thank You: a handwritten-style message, warm and simple, not generic."));
children.push(body("The First Styling: the customer scans the QR code and immediately sees how to wear the product."));

children.push(h2("The Memory Test"));
children.push(body("Six months later, the goal isn't \"I bought a scarf.\" It's: \"I remember how beautifully everything was wrapped,\" \"I loved the styling card,\" \"the packaging felt like opening a gift,\" \"I discovered three new ways to wear it.\" Those memories make people talk about the brand."));

children.push(h2("The Collectible Style Card Idea"));
children.push(body("Every order includes a beautifully designed mini card featuring the product, three styling ideas, a small illustration or editorial photo, and a QR code linking to a short tutorial, with a subtle \"Collect the Series\" note. Someone who buys five scarves over time ends up with five different cards, they become part of the experience rather than something thrown away. This fits the Curate Your Aesthetics positioning because the cards are both useful and beautiful."));

// ============ PART SEVEN: LAUNCH & OPERATIONS ============
children.push(part("PART SEVEN — LAUNCH & OPERATIONS"));

children.push(h1("Chapter 10 — The Launch Playbook"));
children.push(quote("Build a brand people remember before building a brand everyone knows. Growth comes from consistency, not occasional bursts of activity."));

children.push(h2("Phase One — Foundation")); children.push(body("Complete before posting:"));
["Shopify Store", "Product Descriptions", "Shipping Rates", "FAQ", "Returns Policy", "About Us", "Payment Methods", "Email Templates", "Thank You Page"].forEach(t => children.push(bullet(t)));
children.push(body("Social profiles (Instagram, TikTok, Pinterest, Facebook, WhatsApp Business, Snapchat) should share the same profile picture, username, bio, link, and brand colours. Consistency builds trust."));

children.push(h2("Phase Two — Content Bank")); children.push(body("Before launch, build one month's worth of content, not one week's:"));
["Reels — 12", "Carousels — 12", "Stories — 50+", "Pinterest Pins — 30", "Product photos — every SKU", "Lifestyle images — at least 5 per product category"].forEach(t => children.push(bullet(t)));
children.push(body("This means never creating tomorrow's content tonight."));

children.push(h2("Phase Three — Soft Launch")); children.push(body("7 days. Purpose: test, observe, improve, not go viral. Check links, fix typos, test checkout, watch comments, review saves, review profile visits. A rehearsal."));

children.push(h2("Phase Four — Official Launch")); children.push(body("Launch Week Theme: Curate Your Aesthetics, everything ties back to that idea."));
children.push(h3("Launch Week Schedule"));
["Day 1 — Brand Film: who is Lavatera, why it exists.", "Day 2 — The Style Files: tutorial.", "Day 3 — Packaging: real footage.", "Day 4 — Product Story: focus on one hero product.", "Day 5 — Behind the Brand: meet the founder, your story, your vision. People buy from people.", "Day 6 — What's In My Bag?: lifestyle.", "Day 7 — Gift Edit: bundle inspiration."].forEach(t => children.push(bullet(t)));
children.push(body("Notice: seven days without \"BUY NOW\" repeated."));

children.push(h2("Weekly Operating Rhythm"));
children.push(note("as with the Golden Workflow in Part Five, this describes the internal working rhythm, distinct from the 4-posts-a-week public posting cadence."));
["Monday — CEO Day: review analytics, choose products, plan week, research trends.", "Tuesday — Production Day: generate AI, film, edit, design.", "Wednesday — Publishing Day: schedule everything.", "Thursday — Community Day: comments, DMs, customer care, Stories.", "Friday — Sales Day: product spotlight, bundles, offers when appropriate.", "Saturday — Lifestyle Day: editorial content, Pinterest, behind the scenes.", "Sunday — Reflection Day: review performance, organise files, prepare next week."].forEach(t => children.push(bullet(t)));

children.push(h2("The CEO Dashboard")); children.push(body("Every Monday morning, look at five numbers: audience (followers), reach (accounts reached), engagement (saves, shares, comments), website (Shopify visits), sales (orders, revenue, average order value). If a metric doesn't help you make a decision, don't obsess over it."));

children.push(h2("Decision Framework")); children.push(body("Every content idea must answer: does this build trust, teach something, inspire someone, generate conversation, or support a sale? If the answer is no to all five, it probably isn't worth making."));

children.push(h2("The 1% Rule")); children.push(body("Instead of trying to become 10x better overnight, improve by 1% every week: slightly better lighting, a stronger hook, cleaner typography, better pacing, a clearer CTA. Over a year, small improvements compound into a very different brand."));

children.push(h2("The First 100 Orders")); children.push(body("The goal isn't just \"100 orders,\" it's understanding where they come from. A balanced target could look like: 35 from Instagram, 20 from TikTok, 15 from WhatsApp, 15 from repeat customers, 10 from Pinterest, 5 from referrals. The exact numbers don't matter, avoiding reliance on a single platform does."));

children.push(h2("The Stop Doing List")); ["Chase every trend.", "Post just because you \"have to.\"", "Compare your beginning to established brands.", "Change your visual identity every month.", "Create content that doesn't fit your brand just because it's popular."].forEach(t => children.push(bullet(t)));
children.push(body("Consistency compounds."));

children.push(h2("Annual Milestones")); ["First 10 orders.", "First customer repost.", "First repeat customer.", "First order from another state.", "First viral tutorial.", "First 1,000 website visitors.", "First 100 orders."].forEach(t => children.push(bullet(t)));

children.push(h2("The Vision"));
children.push(body("Not the loudest accessories brand in Nigeria, the most thoughtfully curated one. A page where every post feels intentional. Where people save tutorials because they're genuinely useful. Where the packaging is remembered. Where the products feel trustworthy because customers always see the real item. Where AI extends authenticity rather than replacing it. Where someone scrolling pauses because the feed feels calm in a sea of noise. That kind of brand doesn't need to shout. It becomes recognisable because it is consistent."));

children.push(h2("What Comes Next"));
children.push(body("Turning this manual into practical, running assets:"));
["A complete workspace to run Lavatera day to day.", "A reusable AI prompt library.", "A template kit for Reels, Stories, Pinterest, and carousels.", "A Flow prompt library for the actual product line.", "A caption library.", "A hashtag and keyword database.", "A content vault organised by product and content type.", "A KPI dashboard.", "Standard operating procedures for recurring tasks.", "A launch checklist.", "A monthly review template."].forEach(t => children.push(bullet(t)));
children.push(body("At that point, this stops being a strategy document and becomes an operating system, something to actually run the business on every week."));

const doc = new Document({
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 } } },
    children,
  }],
});

Packer.toBuffer(doc).then((buf) => {
  fs.writeFileSync("/home/claude/lavatera_bible/Lavatera_Brand_Content_Bible.docx", buf);
  console.log("saved");
});

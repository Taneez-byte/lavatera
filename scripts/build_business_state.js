const fs = require("fs");
const { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell,
  WidthType, ShadingType, AlignmentType, ImageRun } = require("docx");

const ROSE = "B86E60";
const IMG_DIR = "/home/claude/lavatera/img/";

function h1(text) {
  return new Paragraph({ text, heading: HeadingLevel.HEADING_1, spacing: { before: 300, after: 150 } });
}
function h2(text) {
  return new Paragraph({ text, heading: HeadingLevel.HEADING_2, spacing: { before: 200, after: 100 } });
}
function body(text, opts = {}) {
  return new Paragraph({ children: [new TextRun({ text, ...opts })], spacing: { after: 120 } });
}
function bullet(text) {
  return new Paragraph({ text, bullet: { level: 0 }, spacing: { after: 80 } });
}
function caption(text) {
  return new Paragraph({
    children: [new TextRun({ text, italics: true, size: 18, color: "666666" })],
    spacing: { after: 300 },
    alignment: AlignmentType.LEFT,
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

function img(filename, width, height) {
  const data = fs.readFileSync(IMG_DIR + filename);
  const ext = filename.toLowerCase().endsWith(".png") ? "png" : "jpg";
  return new Paragraph({
    children: [new ImageRun({ data, type: ext, transformation: { width, height } })],
  });
}

const children = [
  new Paragraph({ text: "lavatera.", heading: HeadingLevel.TITLE, alignment: AlignmentType.CENTER }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    children: [new TextRun({ text: "CURRENT BUSINESS STATE — REFERENCE DOCUMENT", italics: true, size: 24 })],
    spacing: { after: 100 },
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    children: [new TextRun({ text: "This document states facts only: brand identity, customer, products, packaging, pricing, and status. It contains no marketing, content, or posting plan by design.", italics: true, size: 18, color: "666666" })],
    spacing: { after: 400 },
  }),

  h1("1. Brand Identity"),
  body("Lavatera (registered as SHOP LAVATERA, RC 9556142) is a Nigerian aesthetic lifestyle brand based in Abuja."),
  body("Tagline: Pretty things for pretty people", { bold: true }),
  body("Brand statement: We make the small things beautiful. And we make sure they actually arrive.", { bold: true }),
  body("Positioning: elevated aesthetic, warm and personal, never cold. Trust and reliable delivery are the core competitive advantage in a market where customers have been let down by unreliable vendors."),
  body("Strategy: no founder face. Products and packaging are the face of the brand."),
  h2("Visual identity"),
  bullet("Rose blush #EFC5BF"),
  bullet("Warm paper #FBF6F0"),
  bullet("Dusty terracotta #B86E60"),
  bullet("Deep charcoal #1A0D0A"),
  bullet("Fonts: Cormorant (display), DM Mono / Jost (body)"),
  bullet("Instagram and TikTok: @shop.lavatera"),

  h1("2. Ideal Customer Profile — Adaeze"),
  bullet("Age 17-24, based in Abuja or Lagos, student or early career"),
  bullet("Active on TikTok and Instagram equally"),
  bullet("Average basket: 2-3 items, NGN 8,000-18,000"),
  bullet("Wears box braids, knotless braids, faux locs, wigs, or weave-ons, not natural afro styling"),
  bullet("Biggest fear: being scammed, ugly or damaged delivery, being ignored after payment"),
  bullet("Earned by: beautiful packaging, fast response, honest tracking"),

  h1("3. Confirmed Product Lineup (Actual Items Ordered)"),
  body("These are the items physically ordered and received, per the current inventory record. Quantities reflect the initial launch order."),

  h2("Phone charms"),
  bullet("Red phone charm (qty 2)"),
  bullet("Pink phone charm (qty 2)"),
  bullet("White butterfly phone charm (qty 2)"),
  bullet("Blue flower phone charm (qty 2)"),
  bullet("Lilac Candy phone charm (qty 2)"),
  bullet("Hello Kitty phone charm (qty 2)"),
  bullet("White flower phone charm — ordered but never arrived, still being chased with the freight agent. Excluded from sale until resolved."),
  bullet("Cute phone charm — ordered but never arrived, still being chased with the freight agent. Excluded from sale until resolved."),
  img("257A2BF8-22E1-498D-A484-C330E6CB737B.jpeg", 200, 355),
  img("BE716877-83BB-4373-847E-9E7EBF38D300.jpeg", 200, 355),
  caption("Phone charm designs, photographed."),

  h2("Claw clips"),
  bullet("Wave dots red claw clip (qty 5)"),
  bullet("Ankola Red Bow claw clip (qty 5)"),
  bullet("Small scissors berry claw clip (qty 5)"),
  bullet("Bow gold label pink claw clip (qty 5)"),
  bullet("Glossy wavy cherry red claw clip (qty 5)"),
  bullet("Glossy wavy leopard print claw clip (qty 5)"),
  bullet("Vintage claw clip, generic design (qty 10)"),
  img("5DA36940-FB26-4F48-89A3-23474DBF0764.jpeg", 210, 310),
  img("0DCB6F58-D015-48AF-A838-CAE788BADEFB.jpeg", 210, 249),
  img("E42DADF8-57EE-4D8B-BC75-22C7932C8D1D.jpeg", 200, 355),
  caption("Claw clip designs, photographed."),

  h2("Scarves"),
  bullet("Smaller vintage scarf (qty 20)"),
  bullet("Larger vintage scarf (qty 8)"),
  img("AB8A3DC4-7D5F-4F2D-A6D5-79DD0C53ABA7.jpeg", 220, 391),
  caption("Scarf print detail, photographed."),

  h2("Cups and bottles"),
  bullet("Pink bottle (qty 2)"),
  bullet("Pink cup (qty 2)"),
  img("C2164D05-E620-496F-A733-472529F70DD4.jpeg", 220, 391),
  img("C4414BEE-7F7A-4BDB-B552-653F707D46F6.jpeg", 220, 391),
  caption("Bottle and cup designs, photographed."),

  h2("Candles"),
  bullet("Scented tea candle, peach blossom (qty 30). Dual purpose: sold as a standalone item and used as the higher-tier gift-with-purchase, shared from the same stock."),

  h2("Informal / in-person only items (not listed on Shopify)"),
  bullet("Sunset lamp (qty 3) — sold through personal network only, packaged in a plain nylon bag, no branded packaging applied. In-person sell price not yet set."),
  bullet("Phone suction cup (qty 24, 21 arrived) — sold informally through personal network."),
  img("2E1FF20B-4DFC-4690-817A-87CFC49A772A.jpeg", 260, 445),
  caption("Phone suction cup colour range."),

  h1("4. Products Ruled Out"),
  bullet("Phone cases — model-specific inventory risk"),
  bullet("Tote bags — founder decision"),
  bullet("Press-on nails and lip glosses — regulatory concerns"),
  bullet("Desk organisers (quilted velvet) — quality risk from supplier listing photos"),
  bullet("Journals and stationery — different brand direction"),
  bullet("Stickers as a sellable product — repurposed instead as a gift-with-purchase insert"),

  h1("5. Packaging"),
  body("Packaging switched from branded ziplock pouches and a monogrammed satin drawstring bag to branded poly mailers in three sizes, to reduce packaging cost as a share of item price, particularly on lower-cost items."),
  img("FullSizeRender.jpeg", 480, 164),
  caption("Poly mailer sizes and branding, as ordered."),
  h2("Packaging tiers"),
  new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      row([cell("Tier", { header: true }), cell("Mailer Size", { header: true }), cell("Used For", { header: true }), cell("Landed Packaging Cost (mailer + card + sticker)", { header: true, width: { size: 30, type: WidthType.PERCENTAGE } })]),
      row([cell("Pouch"), cell("15 x 25cm"), cell("Single small item: one phone charm, one claw clip"), cell("~347 NGN")]),
      row([cell("Medium"), cell("25 x 35cm"), cell("Grouped small items, e.g. multiple claw clips or charms in one order"), cell("~389 NGN")]),
      row([cell("Bag"), cell("35 x 50cm"), cell("Scarves, bottles, cups — replaces the drawstring bag"), cell("~449 NGN")]),
    ],
  }),
  new Paragraph({ text: "", spacing: { after: 150 } }),
  body("The monogrammed satin drawstring bag (dusty rose satin, cream velvet ribbon, gold embroidery) remains a planned future packaging option but is currently paused in favour of the large poly mailer, for cost reasons."),
  body("A styling card (cream cardstock, 'style notes from lavatera') and a sticker are included in every order regardless of tier. A thank-you card is also included, sourced at NGN 70 per unit."),

  h1("6. Gift-With-Purchase Rules"),
  new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      row([cell("Order Total", { header: true }), cell("Gift", { header: true }), cell("Gift Cost", { header: true })]),
      row([cell("Any order"), cell("Sticker"), cell("~68 NGN")]),
      row([cell("NGN 7,000 - 19,999"), cell("Butterfly keychain"), cell("175 NGN")]),
      row([cell("NGN 20,000+"), cell("Peach blossom candle (replaces keychain)"), cell("737 NGN")]),
    ],
  }),
  new Paragraph({ text: "", spacing: { after: 150 } }),
  body("Gifts are triggered by total order value, not by individual item price or item count."),

  h1("7. Pricing"),
  body("Retail prices are set at (landed item cost + packaging cost) divided by a target margin, rounded to the nearest 100. Two pricing options exist; which one is live has not yet been finalised."),
  new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      row([cell("Item", { header: true, width: { size: 30, type: WidthType.PERCENTAGE } }), cell("Option A — 40% margin (NGN)", { header: true }), cell("Option B — 44% margin, buffered (NGN)", { header: true })]),
      row([cell("Phone suction cup"), cell("1,100"), cell("1,200")]),
      row([cell("Ankola claw clip"), cell("1,600"), cell("1,700")]),
      row([cell("Glossy wavy claw clip"), cell("1,800"), cell("1,900")]),
      row([cell("Small scissors claw clip"), cell("1,800"), cell("1,900")]),
      row([cell("Wave dots claw clip"), cell("1,900"), cell("2,000")]),
      row([cell("Bow gold label claw clip"), cell("2,000"), cell("2,200")]),
      row([cell("Vintage claw clip (generic)"), cell("3,200"), cell("3,400")]),
      row([cell("Red / Pink phone charm"), cell("2,400 - 2,500"), cell("2,600 - 2,700")]),
      row([cell("White butterfly phone charm"), cell("2,600"), cell("2,800")]),
      row([cell("Blue flower phone charm"), cell("3,400"), cell("3,600")]),
      row([cell("Lilac Candy phone charm"), cell("5,400"), cell("5,800")]),
      row([cell("Hello Kitty phone charm"), cell("5,600"), cell("6,000")]),
      row([cell("Peach blossom candle (standalone)"), cell("1,800"), cell("1,900")]),
      row([cell("Smaller vintage scarf"), cell("4,100"), cell("4,400")]),
      row([cell("Larger vintage scarf"), cell("4,900"), cell("5,300")]),
      row([cell("Pink bottle"), cell("7,000"), cell("7,600")]),
      row([cell("Pink cup"), cell("8,000"), cell("8,600")]),
    ],
  }),

  h1("8. Logistics"),
  bullet("Inbound freight: Skyjet International, Guangzhou to Abuja, air freight direct (not routed through Lagos)"),
  bullet("Interstate delivery: GUO Transport"),
  bullet("Same-city Abuja delivery: GIG Logistics via the GIGGo app"),
  bullet("Sourcing platform: 1688, direct, no agent"),

  h1("9. Current Status"),
  bullet("Product photography: underway, core lighting and styling issues resolved, photos completed for phone charms, claw clips, scarves, candles, bottles, and cups"),
  bullet("Additional content in progress: video of claw clips worn in hair, video of scarves worn, to show real-world use of designs that are not self-explanatory as flat product shots"),
  bullet("Shopify listings: not yet published"),
  bullet("Instagram and TikTok (@shop.lavatera): accounts set up, not yet public"),
  bullet("White flower phone charm and Cute phone charm: unresolved, still being chased with the freight agent"),
  bullet("Sunset lamp: confirmed informal, in-person sale only, not a Shopify SKU"),
  bullet("Gold ear cuff: appears in product photography as a styling prop, not currently a confirmed sellable SKU"),
];

const doc = new Document({
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 } } },
    children,
  }],
});

Packer.toBuffer(doc).then((buf) => {
  fs.writeFileSync("/home/claude/lavatera/Lavatera_Current_Business_State.docx", buf);
  console.log("saved");
});

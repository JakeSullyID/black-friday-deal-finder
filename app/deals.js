// FridayLens deal data — 40 Black Friday / Cyber Monday deals.
// v4 (29 Nov 2026): audit board. Prices, verdicts and check times are
// UNCHANGED from v3 (28 Nov 2026, 18:26-18:35 WIB). The only data added
// is an `audit` field on 4 deals where a price tracker or a second source
// confirmed the price against its history (see the audit note on each).
// Deals without that proof keep their plain v3 verdict badge — no stamp,
// no invented history. A LEGIT stamp means the price is an all-time low
// (or, for the Frame, $48 above its record low); the note names the source.
// History points are real recorded prices only, never interpolated.
// Every deal below was found and checked by the agent on 28 Nov 2026
// (18:26-18:35 WIB) by reading a deals roundup that names the store,
// cross-checked against a second roundup where one is listed.
//   sale  = the sale price shown by the source (USD)
//   usual = the usual / list price the source shows (USD)
//   pct   = computed from sale and usual, never typed in by hand
//   link  = the store's own search page for the product (opens the store
//           and shows the matching product at the top; verified live for
//           Best Buy, Dell and Google Store on 28 Nov 2026)
//   checked = when this agent read the price, in WIB
//   source  = the roundup that showed the price
//   verdict = real | strong | routine (see verdictText in filters.js)
//   evidence = the one-line reason for the verdict
// Prices change during the sale; the site tells shoppers to confirm the
// live price at the store before buying.

export const CHECKED_ON = "28 Nov 2026, 18:26-18:35 WIB";
export const DEAL_COUNT = 40;

export const DEALS = [
  {
    id: "airpods-pro-3",
    name: "Apple AirPods Pro 3",
    category: "Audio",
    store: "Target",
    sale: 149.99, usual: 249.99,
    link: "https://www.target.com/s?searchTerm=Apple+AirPods+Pro+3",
    source: "The Shortcut, Black Friday deals (prices checked Fri 27 Nov)",
    evidence: "Lowest price yet for the Pro 3; same $149 at Amazon and Walmart.",
    verdict: "real",
    alsoAt: [
      { store: "Amazon", price: 149.00 },
      { store: "Walmart", price: 149.00 }
    ]
  },
  {
    id: "sony-wh1000xm5",
    name: "Sony WH-1000XM5 noise-cancelling headphones",
    category: "Audio",
    store: "Best Buy",
    sale: 169.99, usual: 398.00,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5",
    source: "The Shortcut, Black Friday deals (prices checked Fri 27 Nov)",
    evidence: "$229 off Sony's flagship ANC headphones; near its all-time low.",
    verdict: "real",
    audit: {
      stamp: "legit", label: "ALL-TIME LOW",
      note: "HotHardware (20 Nov 2026): Best Buy cut the XM5 to an all-time low in its doorbuster sale.",
      history: null
    },
    alsoAt: []
  },
  {
    id: "beats-studio-pro",
    name: "Beats Studio Pro wireless headphones",
    category: "Audio",
    store: "Walmart",
    sale: 99.00, usual: 299.00,
    link: "https://www.walmart.com/search?q=Beats+Studio+Pro",
    source: "The Shortcut, Black Friday deals (prices checked Fri 27 Nov)",
    evidence: "67% off — the deepest headphone cut in the sale.",
    verdict: "real",
    alsoAt: []
  },
  {
    id: "beats-solo-4",
    name: "Beats Solo 4 on-ear headphones",
    category: "Audio",
    store: "Target",
    sale: 79.99, usual: 199.99,
    link: "https://www.target.com/s?searchTerm=Beats+Solo+4",
    source: "TradingView / Benzinga, Black Friday 2026 tech deals (27 Nov)",
    evidence: "60% off; a genuine clearance-level price for Solo 4.",
    verdict: "strong",
    alsoAt: []
  },
  {
    id: "galaxy-s26-ultra",
    name: "Samsung Galaxy S26 Ultra 256GB",
    category: "Phones & Wearables",
    store: "Amazon",
    sale: 949.99, usual: 1399.99,
    link: "https://www.amazon.com/s?k=Samsung+Galaxy+S26+Ultra+256GB",
    source: "The Shortcut, Black Friday deals (prices checked Fri 27 Nov)",
    evidence: "$450 off the new flagship; the best unlocked price seen.",
    verdict: "strong",
    alsoAt: []
  },
  {
    id: "iphone-air",
    name: "Apple iPhone Air",
    category: "Phones & Wearables",
    store: "Best Buy",
    sale: 799.00, usual: 1099.00,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=iPhone+Air",
    source: "The Shortcut, Black Friday deals (prices checked Fri 27 Nov)",
    evidence: "$300 off a phone that launched at $1,099.",
    verdict: "strong",
    alsoAt: []
  },
  {
    id: "apple-watch-series-12",
    name: "Apple Watch Series 12",
    category: "Phones & Wearables",
    store: "Target",
    sale: 299.99, usual: 399.99,
    link: "https://www.target.com/s?searchTerm=Apple+Watch+Series+12",
    source: "The Shortcut, Black Friday deals (prices checked Fri 27 Nov)",
    evidence: "$100 off the newest Watch; matches the best price seen.",
    verdict: "strong",
    alsoAt: []
  },
  {
    id: "pixel-watch-5",
    name: "Google Pixel Watch 5 (41mm, Wi-Fi)",
    category: "Phones & Wearables",
    store: "Amazon",
    sale: 284.99, usual: 400.00,
    link: "https://www.amazon.com/s?k=Google+Pixel+Watch+5+41mm",
    source: "9to5Google, Pixel Watch 5 hits a new low (27 Nov 2026)",
    evidence: "41mm Obsidian $284.99 at Amazon, lowest ever; other 41mm colorways $299. 29% off.",
    verdict: "strong",
    audit: {
      stamp: "legit", label: "ALL-TIME LOW",
      note: "Obsidian 41mm: lowest ever (9to5Google, 27 Nov); $15 below the Black Friday price it held all month (Android Authority, 26 Nov). Other 41mm colorways $299, also their lowest yet (WIRED).",
      history: [
        { label: "Early Nov", price: 299.99 },
        { label: "25 Nov", price: 299.99 },
        { label: "26 Nov", price: 284.99 }
      ]
    },
    alsoAt: []
  },
  {
    id: "macbook-air-13-m5",
    name: "Apple MacBook Air 13-inch (M5, 16GB, 512GB)",
    category: "Laptops",
    store: "Amazon",
    sale: 999.00, usual: 1299.00,
    link: "https://www.amazon.com/s?k=MacBook+Air+13+M5+16GB+512GB",
    source: "TechSpot, best Black Friday 2026 tech deals (26 Nov); TechResearchOnline (27 Nov)",
    evidence: "$300 off; two roundups call it the best all-round laptop deal.",
    verdict: "real",
    alsoAt: []
  },
  {
    id: "macbook-air-15-m5",
    name: "Apple MacBook Air 15-inch (M5, 16GB, 512GB)",
    category: "Laptops",
    store: "Amazon",
    sale: 1199.00, usual: 1499.00,
    link: "https://www.amazon.com/s?k=MacBook+Air+15+M5+16GB+512GB",
    source: "TechResearchOnline, Black Friday laptop deals (27 Nov)",
    evidence: "$300 off the bigger Air; same cut per inch as the 13-inch.",
    verdict: "strong",
    alsoAt: []
  },
  {
    id: "dell-xps-13",
    name: "Dell XPS 13 (Core 5 320, 8GB, 256GB, touch)",
    category: "Laptops",
    store: "Dell",
    sale: 549.99, usual: 749.99,
    link: "https://www.dell.com/en-us/search/xps%2013",
    source: "Product Bible, laptop Black Friday deals (23 Nov); Dell search verified 28 Nov",
    evidence: "$149 below its $699 launch price; Dell flags it a Black Friday deal.",
    verdict: "real",
    alsoAt: []
  },
  {
    id: "hp-omnibook-5-oled",
    name: "HP OmniBook 5 14-inch 2K OLED touchscreen",
    category: "Laptops",
    store: "Best Buy",
    sale: 449.99, usual: 799.99,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14+OLED",
    source: "TradingView / Benzinga, Black Friday 2026 tech deals (27 Nov); TechSpot (26 Nov)",
    evidence: "44% off with an OLED screen — the budget laptop deal of the sale.",
    verdict: "real",
    alsoAt: []
  },
  {
    id: "asus-vivobook-14",
    name: "ASUS Vivobook 14 2K (Snapdragon X1, 8GB, 256GB)",
    category: "Laptops",
    store: "Best Buy",
    sale: 699.99, usual: 700.00,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=ASUS+Vivobook+14+2K",
    source: "Best Buy product page, live (28 Nov 2026, 18:32 WIB)",
    evidence: "Deal is over: $399.99 was a one-day Deal of the Day on 18 Nov; Best Buy now lists it at $699.99, full price.",
    verdict: "routine",
    alsoAt: []
  },
  {
    id: "lenovo-ideapad-slim-3x",
    name: "Lenovo IdeaPad Slim 3x (Snapdragon X, 16GB, 256GB)",
    category: "Laptops",
    store: "Best Buy",
    sale: 499.99, usual: 849.99,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=Lenovo+IdeaPad+Slim+3x",
    source: "Best Buy product page (26 Nov); 9to5Toys (26 Nov); TechResearchOnline (27 Nov)",
    evidence: "16GB for $500 — $350 off; Best Buy lists $499.99 (was $849.99).",
    verdict: "strong",
    alsoAt: []
  },
  {
    id: "acer-nitro-v16",
    name: "Acer Nitro V 16 (Core 7 240H, RTX 5060, 16GB, 165Hz)",
    category: "Laptops",
    store: "Best Buy",
    sale: 1050.00, usual: 1800.00,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=Acer+Nitro+V+16+RTX+5060",
    source: "TechResearchOnline, Black Friday laptop deals (27 Nov)",
    evidence: "RTX 5060 gaming laptop for $1,050 — $750 under list.",
    verdict: "strong",
    alsoAt: []
  },
  {
    id: "surface-laptop-138",
    name: "Microsoft Surface Laptop 13.8-inch (Snapdragon X Elite, 16GB, 256GB)",
    category: "Laptops",
    store: "Amazon",
    sale: 899.99, usual: 1369.99,
    link: "https://www.amazon.com/s?k=Microsoft+Surface+Laptop+13.8+Snapdragon+X+Elite",
    source: "TechSpot, best Black Friday 2026 tech deals (26 Nov)",
    evidence: "34% off the Snapdragon X Elite model; $470 saved.",
    verdict: "strong",
    alsoAt: []
  },
  {
    id: "lg-b6e-55-oled",
    name: "LG B6E 55-inch OLED AI 4K TV",
    category: "TVs",
    store: "Best Buy",
    sale: 699.99, usual: 1399.99,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=LG+B6E+55+OLED",
    source: "The Gadgeteer, Black Friday OLED TV deals (20 Nov); AppleInsider (21 Nov)",
    evidence: "Half price; the cheapest way into a current-year OLED panel.",
    verdict: "real",
    alsoAt: []
  },
  {
    id: "lg-b6-65-oled",
    name: "LG B6 65-inch OLED AI 4K TV",
    category: "TVs",
    store: "Amazon",
    sale: 999.99, usual: 1999.99,
    link: "https://www.amazon.com/s?k=LG+B6+65+OLED+4K+TV",
    source: "The Gadgeteer, Black Friday OLED TV deals (20 Nov); CNN Underscored TV deals (27 Nov)",
    evidence: "65-inch OLED for $999 — $1,000 off, and Best Buy matches it.",
    verdict: "real",
    alsoAt: [{ store: "Best Buy", price: 999.99 }]
  },
  {
    id: "lg-c6-65-oled",
    name: "LG C6 65-inch OLED evo AI 4K TV",
    category: "TVs",
    store: "Amazon",
    sale: 1399.99, usual: 2699.99,
    link: "https://www.amazon.com/s?k=LG+C6+65+OLED+4K+TV",
    source: "The Gadgeteer (20 Nov); AppleInsider (21 Nov); The Shortcut (27 Nov)",
    evidence: "$1,300 off the step-up OLED; Amazon and Best Buy both at $1,399.99.",
    verdict: "real",
    alsoAt: [{ store: "Best Buy", price: 1399.99 }]
  },
  {
    id: "samsung-s90h-65-oled",
    name: "Samsung S90H 65-inch OLED 4K TV (Glare Free)",
    category: "TVs",
    store: "Amazon",
    sale: 1399.99, usual: 2699.99,
    link: "https://www.amazon.com/s?k=Samsung+S90H+65+OLED+4K+TV",
    source: "The Gadgeteer (20 Nov); AppleInsider (21 Nov)",
    evidence: "Same $1,399.99 as the LG C6 but glare-free matte screen, no Dolby Vision.",
    verdict: "strong",
    alsoAt: [{ store: "Best Buy", price: 1399.99 }]
  },
  {
    id: "sony-bravia-6-65-oled",
    name: "Sony BRAVIA 6 65-inch OLED 4K TV",
    category: "TVs",
    store: "Amazon",
    sale: 1198.00, usual: 1999.99,
    link: "https://www.amazon.com/s?k=Sony+BRAVIA+6+65+OLED+4K+TV",
    source: "The Gadgeteer, Black Friday OLED TV deals (20 Nov)",
    evidence: "40% off Sony's OLED; Amazon undercuts Best Buy's $1,199.99 by $1.99.",
    verdict: "strong",
    alsoAt: [{ store: "Best Buy", price: 1199.99 }]
  },
  {
    id: "hisense-98-qd5",
    name: "Hisense 98-inch QD5 QLED 4K TV",
    category: "TVs",
    store: "Best Buy",
    sale: 799.99, usual: 2499.99,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=Hisense+98+QD5",
    source: "The Shortcut, Black Friday deals (27 Nov); DealNews (27 Nov)",
    evidence: "68% off — the biggest percentage cut on any TV in the sale.",
    verdict: "real",
    alsoAt: []
  },
  {
    id: "tcl-65-fire-tv",
    name: "TCL 65-inch 4K UHD HDR Smart TV with Fire TV",
    category: "TVs",
    store: "Best Buy",
    sale: 229.99, usual: 469.99,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65+4K+Fire+TV",
    source: "BeeBulletin, Black Friday deals 2026 (27 Nov); TradingView (27 Nov)",
    evidence: "$240 off; the cheapest big-screen 4K TV from a major store.",
    verdict: "real",
    alsoAt: []
  },
  {
    id: "hisense-65-h5r1",
    name: "Hisense 65-inch H5R1 4K Roku TV",
    category: "TVs",
    store: "Walmart",
    sale: 228.00, usual: 398.00,
    link: "https://www.walmart.com/search?q=Hisense+65+H5R1+4K+Roku+TV",
    source: "TradingView / Benzinga, Black Friday 2026 tech deals (27 Nov)",
    evidence: "43% off a 65-inch 4K Roku TV — the Walmart doorbuster price.",
    verdict: "strong",
    alsoAt: []
  },
  {
    id: "samsung-frame-65",
    name: "Samsung 65-inch The Frame TV (2025)",
    category: "TVs",
    store: "Amazon",
    sale: 898.00, usual: 1499.99,
    link: "https://www.amazon.com/s?k=Samsung+65+The+Frame+TV+2025",
    source: "CNN Underscored, Black Friday TV deals (27 Nov)",
    evidence: "40% off the art TV; CNN notes it is $48 shy of its record low.",
    verdict: "strong",
    audit: {
      stamp: "legit", label: "NEAR RECORD LOW",
      note: "CNN Underscored (27 Nov): $898 is $48 above this TV's record low — close, but not the low itself.",
      history: null
    },
    alsoAt: [{ store: "Best Buy", price: 900.00 }]
  },
  {
    id: "switch-2-mario-kart",
    name: "Nintendo Switch 2 + Mario Kart World bundle",
    category: "Gaming",
    store: "Walmart",
    sale: 499.99, usual: 549.99,
    link: "https://www.walmart.com/search?q=Nintendo+Switch+2+Mario+Kart+World+bundle",
    source: "The Shortcut, Black Friday deals (27 Nov); TradingView (27 Nov)",
    evidence: "Only 9% off — but a rare cut on a brand-new console, and the best gaming deal of the weekend.",
    verdict: "routine",
    alsoAt: []
  },
  {
    id: "dualsense-controller",
    name: "PlayStation DualSense wireless controller",
    category: "Gaming",
    store: "Walmart",
    sale: 54.00, usual: 74.99,
    link: "https://www.walmart.com/search?q=PlayStation+DualSense+wireless+controller",
    source: "The Shortcut, Black Friday deals (27 Nov)",
    evidence: "28% off the standard PS5 controller; Target lists it at $54.99.",
    verdict: "strong",
    alsoAt: [{ store: "Target", price: 54.99 }]
  },
  {
    id: "fire-tv-stick-4k",
    name: "Amazon Fire TV Stick 4K",
    category: "Streaming",
    store: "Amazon",
    sale: 19.99, usual: 59.99,
    link: "https://www.amazon.com/s?k=Fire+TV+Stick+4K",
    source: "The Shortcut, Black Friday deals (27 Nov)",
    evidence: "67% off — the classic Black Friday streamer price.",
    verdict: "real",
    alsoAt: []
  },
  {
    id: "echo-studio",
    name: "Amazon Echo Studio smart speaker",
    category: "Streaming",
    store: "Amazon",
    sale: 159.99, usual: 219.99,
    link: "https://www.amazon.com/s?k=Amazon+Echo+Studio",
    source: "The Shortcut, Black Friday deals (27 Nov)",
    evidence: "$60 off Amazon's best-sounding Echo.",
    verdict: "strong",
    alsoAt: []
  },
  {
    id: "echo-time",
    name: "Amazon Echo Time smart alarm clock",
    category: "Streaming",
    store: "Amazon",
    sale: 99.99, usual: 199.99,
    link: "https://www.amazon.com/s?k=Amazon+Echo+Time",
    source: "The Shortcut, Black Friday deals (27 Nov); HomeAutomationWeekly (24 Nov)",
    evidence: "Half price on the all-new Alexa+ bedside clock.",
    verdict: "strong",
    alsoAt: []
  },
  {
    id: "kindle-paperwhite",
    name: "Amazon Kindle Paperwhite",
    category: "Streaming",
    store: "Target",
    sale: 129.99, usual: 199.99,
    link: "https://www.target.com/s?searchTerm=Kindle+Paperwhite",
    source: "TradingView / Benzinga, Black Friday 2026 tech deals (27 Nov)",
    evidence: "$70 off the Paperwhite at Target.",
    verdict: "strong",
    alsoAt: []
  },
  {
    id: "ring-doorbell-2k",
    name: "Ring Wired Doorbell 2K (newest)",
    category: "Smart Home",
    store: "Amazon",
    sale: 39.99, usual: 79.99,
    link: "https://www.amazon.com/s?k=Ring+Wired+Doorbell+2K",
    source: "HomeAutomationWeekly, Black Friday smart home deals (prices checked 24 Nov)",
    evidence: "Half price on the newest wired Ring doorbell.",
    verdict: "real",
    alsoAt: []
  },
  {
    id: "nest-thermostat",
    name: "Google Nest Thermostat",
    category: "Smart Home",
    store: "Google Store",
    sale: 89.99, usual: 129.99,
    link: "https://store.google.com/search?q=Nest+Thermostat",
    source: "HomeAutomationWeekly (24 Nov); Security.org (27 Nov); Google Store search verified 28 Nov",
    evidence: "$40 off; Google Store's own Black Friday price, ends 2 Dec.",
    verdict: "strong",
    alsoAt: []
  },
  {
    id: "blink-outdoor-4",
    name: "Blink Outdoor 4 wireless security camera",
    category: "Smart Home",
    store: "Amazon",
    sale: 23.99, usual: 69.99,
    link: "https://www.amazon.com/s?k=Blink+Outdoor+4+wireless+security+camera",
    source: "CouponGreat price history (checked 27 Nov); BasketPrice (verified 28 Nov); DealNews (24 Nov)",
    evidence: "66% off; $23.99 is the all-time low at Amazon (DealNews), add-on camera.",
    verdict: "real",
    audit: {
      stamp: "legit", label: "ALL-TIME LOW",
      note: "CouponGreat price history: $23.99 since 7 Nov (was $26.99 Oct 22–Nov 1); DealNews calls it the all-time low at Amazon; deal.ai (checked 28 Nov): lowest price seen in 30 days.",
      history: [
        { label: "22 Oct", price: 26.99 },
        { label: "7 Nov", price: 23.99 },
        { label: "28 Nov", price: 23.99 }
      ]
    },
    alsoAt: []
  },
  {
    id: "dyson-v12",
    name: "Dyson V12 Detect Slim cordless vacuum",
    category: "Home & Cleaning",
    store: "Walmart",
    sale: 399.99, usual: 729.99,
    link: "https://www.walmart.com/search?q=Dyson+V12+Detect+Slim",
    source: "Walmart.com (24 Nov); Koupon.ai (23 Nov); Facebook deal posts (26-27 Nov)",
    evidence: "45% off; Walmart now $399.99, $330 under list.",
    verdict: "strong",
    alsoAt: []
  },
  {
    id: "dyson-v8",
    name: "Dyson V8 Cyclone cordless vacuum",
    category: "Home & Cleaning",
    store: "Amazon",
    sale: 299.00, usual: 399.99,
    link: "https://www.amazon.com/s?k=Dyson+V8+Cyclone+cordless+vacuum",
    source: "CNN Underscored, Black Friday vacuum deals (26 Nov); Product Bible (17 Nov)",
    evidence: "CNN's pick for best-value Dyson; $299 at Amazon, $300 at Dyson and Walmart.",
    verdict: "strong",
    alsoAt: [
      { store: "Dyson", price: 300.00 },
      { store: "Walmart", price: 300.00 }
    ]
  },
  {
    id: "shark-powerdetect-robot",
    name: "Shark PowerDetect 2-in-1 Robot Vacuum and Mop",
    category: "Home & Cleaning",
    store: "Walmart",
    sale: 530.10, usual: 999.99,
    link: "https://www.walmart.com/search?q=Shark+PowerDetect+robot+vacuum+mop",
    source: "Walmart.com (21 Nov); PriceWatchPro (updated 27 Nov 02:01)",
    evidence: "Walmart's price is $530.10 (47% off, $0.20 above its recorded low); $499.99 now lives at Best Buy and Amazon.",
    verdict: "real",
    alsoAt: [
      { store: "Best Buy", price: 499.99 },
      { store: "Amazon", price: 499.99 }
    ]
  },
  {
    id: "lego-red-panda",
    name: "LEGO Creator 3-in-1 Cute Animals: Red Panda",
    category: "Toys & LEGO",
    store: "Walmart",
    sale: 15.00, usual: 29.99,
    link: "https://www.walmart.com/search?q=LEGO+Creator+Red+Panda",
    source: "DealNews, LEGO Black Friday deals at Walmart (27 Nov); Consumer Queen (23 Nov)",
    evidence: "50% off; the cheapest LEGO doorbuster in Walmart's sale.",
    verdict: "real",
    alsoAt: []
  },
  {
    id: "lego-ferrari-sf24",
    name: "LEGO Speed Champions Ferrari SF-24 Formula 1 Race Car",
    category: "Toys & LEGO",
    store: "Amazon",
    sale: 15.39, usual: 26.99,
    link: "https://www.amazon.com/s?k=LEGO+Speed+Champions+Ferrari+SF-24",
    source: "CNN Underscored, Black Friday LEGO deals (27 Nov); JaysBrickBlog (28 Nov); BrickSleuth (19 Nov)",
    evidence: "43% off; $15.39 at Amazon (CNN rounds it to $15).",
    verdict: "real",
    alsoAt: []
  },
  {
    id: "lego-jango-fett",
    name: "LEGO Star Wars Jango Fett's Starship",
    category: "Toys & LEGO",
    store: "Walmart",
    sale: 35.00, usual: 69.99,
    link: "https://www.walmart.com/search?q=LEGO+Star+Wars+Jango+Fett+Starship",
    source: "DealNews, LEGO Black Friday deals at Walmart (27 Nov); Consumer Queen (23 Nov)",
    evidence: "50% off a Star Wars set that rarely goes on sale.",
    verdict: "real",
    alsoAt: []
  }
];

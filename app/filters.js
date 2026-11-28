// FridayLens filtering, sorting and verdict logic — pure functions, no DOM.
// A deal's discount is always computed from its two prices, so the
// percentage on screen can never disagree with the prices.

export function pctOff(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function saved(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

// Verdicts: real is an all-time or near-all-time low, strong is a solid
// cut below the price shoppers usually pay, routine is a modest cut.
export const VERDICTS = {
  real: { label: "REAL DEAL", score: 3, blurb: "All-time low or near it" },
  strong: { label: "STRONG PRICE", score: 2, blurb: "Well below the usual price" },
  routine: { label: "ROUTINE SALE", score: 1, blurb: "A modest cut — often this cheap" }
};

export function verdictScore(deal) {
  // Best deals first: verdict first, then biggest percentage, then dollars saved.
  return VERDICTS[deal.verdict].score * 10000 + pctOff(deal) * 100 + Math.min(saved(deal), 999);
}

export const CATEGORIES = [
  "Audio", "Phones & Wearables", "Laptops", "TVs", "Gaming",
  "Streaming", "Smart Home", "Home & Cleaning", "Toys & LEGO"
];

export const STORES = ["Amazon", "Best Buy", "Walmart", "Target", "Dell", "Google Store", "Dyson"];

export function applyFilters(deals, state) {
  const q = state.q.trim().toLowerCase();
  let out = deals.filter((d) => {
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (state.minDiscount > 0 && pctOff(d) < state.minDiscount) return false;
    if (state.realOnly && d.verdict !== "real") return false;
    if (q && !(d.name + " " + d.category + " " + d.store).toLowerCase().includes(q)) return false;
    return true;
  });
  const sorters = {
    verdict: (a, b) => verdictScore(b) - verdictScore(a),
    discount: (a, b) => pctOff(b) - pctOff(a) || saved(b) - saved(a),
    saved: (a, b) => saved(b) - saved(a),
    priceAsc: (a, b) => a.sale - b.sale,
    priceDesc: (a, b) => b.sale - a.sale
  };
  out = out.slice().sort(sorters[state.sort] || sorters.verdict);
  return out;
}

// Same product at more than one store: the cheapest listing wins the
// "best price" flag, so a shopper sees the comparison without hunting.
export function bestPriceDeal(deals, name) {
  const same = deals.filter((d) => d.name === name);
  if (same.length < 2) return null;
  return same.reduce((a, b) => (a.sale <= b.sale ? a : b));
}

// FridayLens views v2 — turns deal data into HTML. No network, no images
// from other sites: every card is built from app/deals.js alone.

import { DEALS, CHECKED_ON } from "./deals.js";
import { pctOff, saved, money, VERDICTS, applyFilters } from "./filters.js";

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function cardHTML(d, featured = false) {
  const v = VERDICTS[d.verdict];
  const also = (d.alsoAt || []).map((a) =>
    `<span class="also">Also at ${esc(a.store)} ${money(a.price)}</span>`).join("");
  return `<article class="card verdict-${d.verdict}${featured ? " featured" : ""}" data-id="${d.id}">
    <div class="card-top">
      <span class="badge">${v.label}</span>
      <span class="store-chip">${esc(d.store)}</span>
    </div>
    <h3><a href="#/deal/${d.id}">${esc(d.name)}</a></h3>
    <p class="cat">${esc(d.category)}</p>
    <div class="prices">
      <span class="sale">${money(d.sale)}</span>
      <span class="usual"><s>${money(d.usual)}</s></span>
      <span class="off">-${pctOff(d)}%</span>
    </div>
    <p class="saved-line">You save <span class="save-amount">${money(saved(d))}</span> at ${esc(d.store)}</p>
    <p class="evidence">${esc(d.evidence)}</p>
    ${also}
    <p class="meta">Checked ${esc(CHECKED_ON)} &middot; Source: ${esc(d.source)}</p>
    <a class="cta" href="${esc(d.link)}" target="_blank" rel="noopener">View at ${esc(d.store)} &rarr;</a>
  </article>`;
}

export function countHTML(state) {
  const rows = applyFilters(DEALS, state);
  const realCount = DEALS.filter((d) => d.verdict === "real").length;
  return `<p class="count" id="count"><b>${rows.length} of ${DEALS.length} deals</b>
    &middot; ${realCount} marked REAL DEAL &middot; checked ${esc(CHECKED_ON)}</p>`;
}

export function listHTML(state) {
  const rows = applyFilters(DEALS, state);
  if (!rows.length) {
    return `<div class="empty"><h2>No deals match that search</h2>
      <p>Try a different word, a lower discount, or clear the REAL DEAL filter.</p></div>`;
  }
  return `<div class="grid">` + rows.map((d) => cardHTML(d)).join("") + `</div>`;
}

export function topPicksHTML(state) {
  // Top picks follow the same filters as the list, so the section never
  // shows deals the filters just hid. Empty when nothing real matches.
  const pool = applyFilters(DEALS, state).filter((d) => d.verdict === "real");
  if (!pool.length) return "";
  const picks = pool.slice().sort((a, b) => pctOff(b) - pctOff(a)).slice(0, 3);
  return `<section class="picks" aria-label="Top picks">
    <div class="picks-head"><h2>Top picks — biggest real cuts</h2>
    <p>The deepest verified discounts on the page right now.</p></div>
    <div class="grid">` + picks.map((d) => cardHTML(d, true)).join("") + `</div></section>`;
}

export function detailHTML(id) {
  const d = DEALS.find((x) => x.id === id);
  if (!d) return `<div class="empty"><h2>Deal not found</h2>
    <p><a href="#/">Back to all deals</a></p></div>`;
  const v = VERDICTS[d.verdict];
  const alsoRows = (d.alsoAt || []).map((a) => {
    const best = a.price > d.sale;
    return `<tr${best ? "" : ' class="best"'}>
      <td>${esc(a.store)}</td><td class="price">${money(a.price)}</td>
      <td>${best ? "Higher than " + esc(d.store) : "Matches the best price"}</td></tr>`;
  }).join("");
  const compare = `<h3>Same product at other stores</h3>` + (alsoRows
    ? `<table class="compare-table">
       <thead><tr><th>Store</th><th>Price</th><th>Against this deal</th></tr></thead>
       <tbody>
         <tr class="best"><td>${esc(d.store)}</td><td class="price">${money(d.sale)}</td><td>Best price we found</td></tr>
         ${alsoRows}
       </tbody></table>
       <p class="note">${esc(d.store)} at ${money(d.sale)} is the cheapest listing we found.</p>`
    : `<p class="note">No other store matched this price when we checked — ${esc(d.store)} is the place to buy it.</p>`);
  return `<article class="detail">
    <p class="crumb"><a href="#/">&larr; All deals</a></p>
    <span class="badge">${v.label}</span>
    <h2>${esc(d.name)}</h2>
    <p class="cat">${esc(d.category)} &middot; ${esc(d.store)}</p>
    <div class="price-panel">
      <div class="prices big">
        <span class="sale">${money(d.sale)}</span>
        <span class="usual"><s>${money(d.usual)}</s></span>
        <span class="off">-${pctOff(d)}%</span>
      </div>
      <p class="saved-line">You save <span class="save-amount">${money(saved(d))}</span> (${pctOff(d)}% off the usual price).</p>
    </div>
    <h3>Is it really a deal?</h3>
    <div class="verdict-box verdict-${d.verdict}">
      <p><strong>${v.label} — ${v.blurb}.</strong> ${esc(d.evidence)}</p>
    </div>
    ${compare}
    <h3>How we checked it</h3>
    <p>Price read ${esc(CHECKED_ON)} from: ${esc(d.source)}. The discount above is
    computed from those two prices, so it always adds up. Prices move during the
    sale — confirm the live price at the store before you buy.</p>
    <a class="cta big" href="${esc(d.link)}" target="_blank" rel="noopener">View at ${esc(d.store)} &rarr;</a>
  </article>`;
}

// FridayLens views — turns deal data into HTML. No network, no images
// from other sites: every card is built from app/deals.js alone.

import { DEALS, CHECKED_ON } from "./deals.js";
import { pctOff, saved, money, VERDICTS, applyFilters } from "./filters.js";

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function cardHTML(d) {
  const v = VERDICTS[d.verdict];
  const also = (d.alsoAt || []).map((a) =>
    `<span class="also">Also at ${esc(a.store)} ${money(a.price)}</span>`).join("");
  return `<article class="card verdict-${d.verdict}" data-id="${d.id}">
    <div class="card-top">
      <span class="badge">${v.label}</span>
      <span class="cat">${esc(d.category)}</span>
    </div>
    <h3><a href="#/deal/${d.id}">${esc(d.name)}</a></h3>
    <div class="prices">
      <span class="sale">${money(d.sale)}</span>
      <span class="usual"><s>${money(d.usual)}</s></span>
      <span class="off">-${pctOff(d)}%</span>
    </div>
    <p class="saved-line">You save ${money(saved(d))} at ${esc(d.store)}</p>
    <p class="evidence">${esc(d.evidence)}</p>
    ${also}
    <p class="meta">Checked ${esc(CHECKED_ON)} · Source: ${esc(d.source)}</p>
    <a class="cta" href="${esc(d.link)}" target="_blank" rel="noopener">View at ${esc(d.store)} &rarr;</a>
  </article>`;
}

export function listHTML(state) {
  const rows = applyFilters(DEALS, state);
  const realCount = DEALS.filter((d) => d.verdict === "real").length;
  const head = `<p class="count" id="count">${rows.length} of ${DEALS.length} deals
    &middot; ${realCount} marked REAL DEAL &middot; checked ${esc(CHECKED_ON)}</p>`;
  if (!rows.length) {
    return head + `<div class="empty"><h2>No deals match that search</h2>
      <p>Try a different word, a lower discount, or clear the REAL DEAL filter.</p></div>`;
  }
  return head + `<div class="grid">` + rows.map(cardHTML).join("") + `</div>`;
}

export function topPicksHTML(state) {
  // Top picks follow the same filters as the list, so the section never
  // shows deals the filters just hid. Empty when nothing real matches.
  const pool = applyFilters(DEALS, state).filter((d) => d.verdict === "real");
  if (!pool.length) return "";
  const picks = pool.slice().sort((a, b) => pctOff(b) - pctOff(a)).slice(0, 3);
  return `<section class="picks"><h2>Top picks — biggest real cuts</h2><div class="grid">` +
    picks.map(cardHTML).join("") + `</div></section>`;
}

export function detailHTML(id) {
  const d = DEALS.find((x) => x.id === id);
  if (!d) return `<div class="empty"><h2>Deal not found</h2>
    <p><a href="#/">Back to all deals</a></p></div>`;
  const v = VERDICTS[d.verdict];
  const alsoRows = (d.alsoAt || []).map((a) =>
    `<li>${esc(a.store)} — <strong>${money(a.price)}</strong>${a.price > d.sale ? " (higher)" : " (same price)"}</li>`).join("");
  const compare = alsoRows
    ? `<h3>Same product at other stores</h3><ul class="also-list">${alsoRows}</ul>
       <p class="note">${esc(d.store)} at ${money(d.sale)} is the cheapest listing we found.</p>`
    : `<h3>Same product at other stores</h3>
       <p class="note">No other store matched this price when we checked — ${esc(d.store)} is the place to buy it.</p>`;
  return `<article class="detail">
    <p><a href="#/">&larr; All deals</a></p>
    <span class="badge">${v.label}</span>
    <h2>${esc(d.name)}</h2>
    <p class="cat">${esc(d.category)} &middot; ${esc(d.store)}</p>
    <div class="prices big">
      <span class="sale">${money(d.sale)}</span>
      <span class="usual"><s>${money(d.usual)}</s></span>
      <span class="off">-${pctOff(d)}%</span>
    </div>
    <p class="saved-line">You save ${money(saved(d))} (${pctOff(d)}% off the usual price).</p>
    <h3>Is it really a deal?</h3>
    <p><strong>${v.label} — ${v.blurb}.</strong> ${esc(d.evidence)}</p>
    ${compare}
    <h3>How we checked it</h3>
    <p>Price read ${esc(CHECKED_ON)} from: ${esc(d.source)}. The discount above is
    computed from those two prices, so it always adds up. Prices move during the
    sale — confirm the live price at the store before you buy.</p>
    <a class="cta big" href="${esc(d.link)}" target="_blank" rel="noopener">View at ${esc(d.store)} &rarr;</a>
  </article>`;
}

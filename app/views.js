// FridayLens views v4 — the audit board. Every card is a split audit:
// the retailer's claim on the left (muted), our verdict on the right.
// A LEGIT seal appears ONLY on deals with a price-history audit in
// deals.js; everything else keeps its plain v3 verdict badge, no stamp.

import { DEALS, CHECKED_ON } from "./deals.js";
import { pctOff, saved, money, VERDICTS, applyFilters } from "./filters.js";

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

// Sparkline from REAL recorded prices only (d.audit.history). Pure
// deterministic math: no randomness, no network, no invented points.
function sparkSVG(history) {
  if (!history || history.length < 2) return "";
  const prices = history.map((h) => h.price);
  let lo = Math.min(...prices), hi = Math.max(...prices);
  if (hi === lo) { hi = lo + 1; }
  const W = 132, H = 40, PL = 4, PR = 4, PT = 6, PB = 14;
  const xs = history.map((_, i) => PL + (i * (W - PL - PR)) / (history.length - 1));
  const ys = prices.map((p) => PT + (1 - (p - lo) / (hi - lo)) * (H - PT - PB));
  const pts = xs.map((x, i) => `${x.toFixed(1)},${ys[i].toFixed(1)}`).join(" ");
  const dots = xs.map((x, i) =>
    `<circle cx="${x.toFixed(1)}" cy="${ys[i].toFixed(1)}" r="3" />`).join("");
  const first = history[0], last = history[history.length - 1];
  return `<svg class="spark" viewBox="0 0 ${W} ${H}" role="img"
    aria-label="Price history: ${esc(first.label)} ${money(first.price)} to ${esc(last.label)} ${money(last.price)}">
    <polyline points="${pts}" />
    ${dots}
    <text x="${PL}" y="${H - 3}">${esc(first.label)}</text>
    <text x="${W - PR}" y="${H - 3}" text-anchor="end">${esc(last.label)}</text>
  </svg>`;
}

function verdictPanelHTML(d) {
  const v = VERDICTS[d.verdict];
  if (d.audit) {
    return `<div class="verdict-panel stamped">
      <p class="verdict-label">Our audit</p>
      <p class="seal seal-legit">&#10003; LEGIT &mdash; ${esc(d.audit.label)}</p>
      ${sparkSVG(d.audit.history)}
      <p class="audit-note">${esc(d.audit.note)}</p>
    </div>`;
  }
  return `<div class="verdict-panel">
    <p class="verdict-label">Our audit</p>
    <p class="verdict-text"><strong>${v.label}</strong> &mdash; ${v.blurb}.</p>
    <p class="audit-note plain">No stamp: no 30-day price history found, so this keeps its plain verdict.</p>
  </div>`;
}

function cardHTML(d, featured = false) {
  const v = VERDICTS[d.verdict];
  const also = (d.alsoAt || []).map((a) =>
    `<span class="also">Also at ${esc(a.store)} ${money(a.price)}</span>`).join("");
  return `<article class="card audit verdict-${d.verdict}${featured ? " featured" : ""}" data-id="${d.id}">
    <div class="card-top">
      <span class="badge">${v.label}</span>
      <span class="store-chip">${esc(d.store)}</span>
    </div>
    <h3><a href="#/deal/${d.id}">${esc(d.name)}</a></h3>
    <p class="cat">${esc(d.category)}</p>
    <div class="audit-split">
      <div class="claim">
        <p class="claim-label">Retailer claims</p>
        <p class="claim-price"><s>${money(d.usual)}</s> &rarr; <b>${money(d.sale)}</b></p>
        <p class="claim-off">-${pctOff(d)}% off list</p>
      </div>
      ${verdictPanelHTML(d)}
    </div>
    <p class="saved-line">You save <span class="save-amount">${money(saved(d))}</span> at ${esc(d.store)}</p>
    <p class="evidence">${esc(d.evidence)}</p>
    ${also}
    <p class="meta">Checked ${esc(CHECKED_ON)} &middot; Source: ${esc(d.source)}</p>
    <a class="cta" href="${esc(d.link)}" target="_blank" rel="noopener">View at ${esc(d.store)} &rarr;</a>
  </article>`;
}

export function auditStripHTML() {
  const stamped = DEALS.filter((d) => d.audit);
  const links = stamped.map((d) =>
    `<a href="#/deal/${d.id}">${esc(d.name)}</a>`).join(" &middot; ");
  return `<section class="audit-strip" aria-label="Price-history audit">
    <p><strong>AUDIT BOARD</strong> &mdash; ${stamped.length} deals earned a <strong>LEGIT</strong> stamp
    after a price-history check: ${links}. The other ${DEALS.length - stamped.length} deals keep their
    plain verdict &mdash; no stamp, no guess.</p>
  </section>`;
}

export function countHTML(state) {
  const rows = applyFilters(DEALS, state);
  const realCount = DEALS.filter((d) => d.verdict === "real").length;
  const stampCount = DEALS.filter((d) => d.audit).length;
  return `<p class="count" id="count"><b>${rows.length} of ${DEALS.length} deals</b>
    &middot; ${realCount} marked REAL DEAL &middot; ${stampCount} LEGIT stamps
    &middot; checked ${esc(CHECKED_ON)}</p>`;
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
  // v4: top picks are the stamped deals — the audit showcase. Only deals
  // with a price-history audit can lead the page; the biggest cuts still
  // lead the grid below under the default sort. Empty when no stamped
  // deal matches the current filters.
  const pool = applyFilters(DEALS, state).filter((d) => d.audit);
  if (!pool.length) return "";
  const picks = pool.slice().sort((a, b) => pctOff(b) - pctOff(a)).slice(0, 3);
  return `<section class="picks" aria-label="Top picks">
    <div class="picks-head"><h2>Top picks — stamped LEGIT</h2>
    <p>Price-history verified: an all-time low, or near it. The proof is on each card.</p></div>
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
  const historyRows = (d.audit && d.audit.history ? d.audit.history : []).map((h) =>
    `<tr><td>${esc(h.label)}</td><td class="price">${money(h.price)}</td></tr>`).join("");
  const historyTable = historyRows
    ? `<h3>Price history we verified</h3>
       <table class="compare-table history-table">
         <thead><tr><th>When</th><th>Price</th></tr></thead>
         <tbody>${historyRows}</tbody>
       </table>
       <p class="note">${esc(d.audit.note)}</p>`
    : "";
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
    <div class="audit-split big">
      <div class="claim">
        <p class="claim-label">Retailer claims</p>
        <p class="claim-price"><s>${money(d.usual)}</s> &rarr; <b>${money(d.sale)}</b></p>
        <p class="claim-off">-${pctOff(d)}% off list</p>
      </div>
      ${verdictPanelHTML(d)}
    </div>
    <p class="saved-line">You save <span class="save-amount">${money(saved(d))}</span> (${pctOff(d)}% off the usual price).</p>
    <h3>Is it really a deal?</h3>
    <div class="verdict-box verdict-${d.verdict}">
      <p><strong>${v.label} — ${v.blurb}.</strong> ${esc(d.evidence)}</p>
      ${d.audit ? `<p class="audit-note">${esc(d.audit.note)}</p>` : ""}
    </div>
    ${historyTable}
    ${compare}
    <h3>How we checked it</h3>
    <p>Price read ${esc(CHECKED_ON)} from: ${esc(d.source)}. The discount above is
    computed from those two prices, so it always adds up. Prices move during the
    sale — confirm the live price at the store before you buy.</p>
    <a class="cta big" href="${esc(d.link)}" target="_blank" rel="noopener">View at ${esc(d.store)} &rarr;</a>
  </article>`;
}

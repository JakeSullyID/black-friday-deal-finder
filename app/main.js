// FridayLens boot — wires the controls, the hash routes and the renders.
// State lives in one object; every control change re-renders the list.

import { DEALS, CHECKED_ON } from "./deals.js";
import { CATEGORIES, STORES, applyFilters } from "./filters.js";
import { listHTML, topPicksHTML, detailHTML, countHTML, auditStripHTML } from "./views.js";

const state = {
  q: "", category: "All", store: "All", minDiscount: 0,
  realOnly: false, sort: "verdict"
};

const $ = (id) => document.getElementById(id);

function fillSelect(id, items) {
  const el = $(id);
  items.forEach((item) => {
    const o = document.createElement("option");
    o.value = item; o.textContent = item;
    el.appendChild(o);
  });
}

function render() {
  const view = $("view");
  const hash = location.hash || "#/";
  if (hash.startsWith("#/deal/")) {
    view.innerHTML = detailHTML(hash.slice(7));
    document.title = "FridayLens — deal detail";
  } else {
    view.innerHTML = countHTML(state) + auditStripHTML() + topPicksHTML(state) + listHTML(state);
    document.title = "FridayLens — Black Friday Deal Finder";
  }
  window.scrollTo(0, 0);
}

function init() {
  fillSelect("category", ["All", ...CATEGORIES]);
  fillSelect("store", ["All", ...STORES]);
  $("q").addEventListener("input", (e) => { state.q = e.target.value; render(); });
  $("category").addEventListener("change", (e) => { state.category = e.target.value; render(); });
  $("store").addEventListener("change", (e) => { state.store = e.target.value; render(); });
  $("minDiscount").addEventListener("change", (e) => { state.minDiscount = Number(e.target.value); render(); });
  $("realOnly").addEventListener("change", (e) => { state.realOnly = e.target.checked; render(); });
  $("sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
  $("clear").addEventListener("click", () => {
    Object.assign(state, { q: "", category: "All", store: "All", minDiscount: 0, realOnly: false, sort: "verdict" });
    $("q").value = ""; $("category").value = "All"; $("store").value = "All";
    $("minDiscount").value = "0"; $("realOnly").checked = false; $("sort").value = "verdict";
    render();
  });
  window.addEventListener("hashchange", render);
  const stats = $("stats");
  if (stats) {
    const real = DEALS.filter((d) => d.verdict === "real").length;
    const stamped = DEALS.filter((d) => d.audit).length;
    stats.innerHTML = `<b>${DEALS.length} deals checked</b> &middot; <b>${real} REAL DEAL</b> &middot; <b>${stamped} LEGIT stamps</b> &middot; prices read ${CHECKED_ON}`;
  }
  render();
}

document.addEventListener("DOMContentLoaded", init);

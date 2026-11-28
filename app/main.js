// main.js — wire the controls to the ledger. The filter state lives
// in the URL hash, so a view can be shared or screenshotted exactly
// as it was found: #q=sony&cat=Audio&min=40&sort=saved

import { DEALS } from "./deals.js";
import { applyFilters } from "./filters.js";
import { cardHtml, summaryHtml, countHtml } from "./render.js";

const els = {
  q: document.getElementById("q"),
  cat: document.getElementById("cat"),
  store: document.getElementById("store"),
  min: document.getElementById("min"),
  minLabel: document.getElementById("min-label"),
  lows: document.getElementById("lows"),
  sort: document.getElementById("sort"),
  grid: document.getElementById("grid"),
  count: document.getElementById("count"),
  summary: document.getElementById("summary"),
};

function fillSelect(el, values) {
  for (const v of values) {
    const opt = document.createElement("option");
    opt.value = v;
    opt.textContent = v;
    el.appendChild(opt);
  }
}
fillSelect(els.cat, ["All", ...new Set(DEALS.map((d) => d.cat))]);
fillSelect(els.store, ["All", ...new Set(DEALS.map((d) => d.store))]);

function readState() {
  return {
    q: els.q.value,
    cat: els.cat.value,
    store: els.store.value,
    minPct: Number(els.min.value),
    lowsOnly: els.lows.checked,
    sort: els.sort.value,
  };
}

function writeHash(state) {
  const p = new URLSearchParams();
  if (state.q) p.set("q", state.q);
  if (state.cat !== "All") p.set("cat", state.cat);
  if (state.store !== "All") p.set("store", state.store);
  if (state.minPct > 0) p.set("min", String(state.minPct));
  if (state.lowsOnly) p.set("lows", "1");
  if (state.sort !== "verdict") p.set("sort", state.sort);
  const h = p.toString();
  history.replaceState(null, "", h ? "#" + h : location.pathname);
}

function render() {
  const state = readState();
  writeHash(state);
  els.minLabel.textContent = state.minPct + "%";
  const shown = applyFilters(DEALS, state);
  els.grid.innerHTML = shown.map((d, i) => cardHtml(d, i < 3)).join("");
  els.count.textContent = countHtml(shown.length, DEALS.length);
  els.summary.textContent = summaryHtml(DEALS);
}

function applyHash() {
  const p = new URLSearchParams(location.hash.slice(1));
  if (p.get("q")) els.q.value = p.get("q");
  if (p.get("cat")) els.cat.value = p.get("cat");
  if (p.get("store")) els.store.value = p.get("store");
  if (p.get("min")) els.min.value = p.get("min");
  if (p.get("lows")) els.lows.checked = true;
  if (p.get("sort")) els.sort.value = p.get("sort");
}

for (const el of [els.q, els.cat, els.store, els.min, els.lows, els.sort]) {
  el.addEventListener("input", render);
  el.addEventListener("change", render);
}
window.addEventListener("hashchange", () => { applyHash(); render(); });

applyHash();
render();

// render.js — turn deal objects into ledger rows (cards) and the
// summary line. All displayed numbers come from filters.js, never
// from the data file, so a card cannot disagree with itself.

import { discountPct, savedUsd, money, totals } from "./filters.js";

function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function cardHtml(deal, isTop) {
  const pct = discountPct(deal);
  const save = savedUsd(deal);
  const chipClass = deal.verdict.toLowerCase().replace(/[^a-z]+/g, "-");
  return `<article class="card">
    ${isTop ? '<div class="top-flag">Top deal</div>' : ""}
    <div class="card-head">
      <span class="pct">-${pct}%</span>
      <span class="chip chip-${chipClass}">${esc(deal.verdict)}</span>
    </div>
    <h3>${esc(deal.name)}</h3>
    <p class="prices"><span class="now">${money(deal.price)}</span>
      <span class="was">${money(deal.was)}</span>
      <span class="save">save ${money(save)}</span></p>
    <p class="note">${esc(deal.note)}</p>
    <p class="meta">${esc(deal.store)} · checked ${esc(deal.checked)}, 2026
      · source: ${esc(deal.src)}</p>
    <a class="store-link" href="${esc(deal.url)}" target="_blank"
      rel="noopener">View at ${esc(deal.store)} →</a>
  </article>`;
}

export function summaryHtml(deals) {
  const t = totals(deals);
  return `${t.count} checked deals · ${money(t.saved)} in total savings `
    + `if you bought one of each · every discount computed from the two `
    + `prices on its card`;
}

export function countHtml(shown, all) {
  return `${shown} of ${all} checked deals shown`;
}

// filters.js — pure helpers: derive the numbers, filter, sort.
// Nothing here touches the DOM, so the arithmetic can be reasoned
// about (and checked) on its own.

export function savedUsd(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

export function discountPct(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function money(n) {
  return "$" + n.toLocaleString("en-US",
    { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

const VERDICT_RANK = {
  "New low": 0, "Strong deal": 1, "Good price": 2,
  "Routine sale": 3, "List-price trap": 4,
};

// state: { q, cat, store, minPct, lowsOnly, sort }
export function applyFilters(deals, state) {
  const q = state.q.trim().toLowerCase();
  const out = deals.filter((d) => {
    if (state.cat !== "All" && d.cat !== state.cat) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (discountPct(d) < state.minPct) return false;
    if (state.lowsOnly && d.verdict !== "New low") return false;
    if (q && !(d.name + " " + d.store + " " + d.cat).toLowerCase()
      .includes(q)) return false;
    return true;
  });
  const by = {
    verdict: (a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict]
      || discountPct(b) - discountPct(a),
    pct: (a, b) => discountPct(b) - discountPct(a),
    saved: (a, b) => savedUsd(b) - savedUsd(a),
    low: (a, b) => a.price - b.price,
    high: (a, b) => b.price - a.price,
  };
  return out.sort(by[state.sort] || by.verdict);
}

export function totals(deals) {
  let saved = 0;
  for (const d of deals) saved += savedUsd(d);
  return { count: deals.length, saved: Math.round(saved * 100) / 100 };
}

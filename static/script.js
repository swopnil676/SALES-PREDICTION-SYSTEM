const $ = s => document.querySelector(s);
const API = ""; // UI and API are served from the same address
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Must match the categories the model was trained on
const OPT = {
  product_category: [["Beauty","💄"],["Clothing","👕"],["Electronics","💻"],["Home","🏠"]],
  region: [["North"],["South"],["East"],["West"]],
  payment_method: [["Card","💳"],["Wallet","👛"],["COD","💵","Cash (COD)"]]
};
const DEFAULTS = { product_category:"Electronics", region:"North", payment_method:"Card" };
const ICON = Object.fromEntries(OPT.product_category);

let sym = localStorage.getItem("sym") || "₹";
let last = null;
let hist = JSON.parse(localStorage.getItem("hist") || "[]");

const money = n => sym + Number(n).toLocaleString(sym === "₹" ? "en-IN" : "en-US", { minimumFractionDigits:2, maximumFractionDigits:2 });

function build(id, name) {
  $(id).innerHTML = OPT[name].map(([v, i, l]) =>
    `<label class="opt"><input type="radio" name="${name}" value="${v}" ${DEFAULTS[name] === v ? "checked" : ""}><span>${i ? `<b>${i}</b>` : ""}${l || v}</span></label>`
  ).join("");
}
build("#g-cat", "product_category"); build("#g-reg", "region"); build("#g-pay", "payment_method");

const form = $("#form"), disc = $("#disc"), qty = $("#qty");
$("#date").value = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);

// Discount slider
const syncDisc = () => { $("#dout").textContent = disc.value + "%"; disc.style.setProperty("--p", disc.value + "%"); };
disc.addEventListener("input", syncDisc); syncDisc();

// Quantity stepper
document.querySelectorAll(".stepper button").forEach(b => b.addEventListener("click", () => {
  qty.value = Math.min(1000, Math.max(1, (parseInt(qty.value) || 1) + +b.dataset.s));
}));

// Currency symbol
function setSym() { document.querySelectorAll(".sym").forEach(e => e.textContent = sym); $("#cur").value = sym; }
$("#cur").addEventListener("change", e => {
  sym = e.target.value; localStorage.setItem("sym", sym); setSym();
  if (last) show(last.b, last.rev, true); renderHist();
});
setSym();

// Cursor spotlight on cards
document.querySelectorAll(".spot").forEach(c => c.addEventListener("pointermove", e => {
  const r = c.getBoundingClientRect();
  c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px");
}));

function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 3800);
}

function countUp(el, to) {
  const from = parseFloat(el.dataset.v || 0), d = REDUCED ? 0 : 900, t0 = performance.now();
  el.dataset.v = to;
  (function f(t) {
    const p = d ? Math.min((t - t0) / d, 1) : 1, e = 1 - Math.pow(1 - p, 3);
    el.textContent = money(from + (to - from) * e);
    if (p < 1) requestAnimationFrame(f);
  })(t0);
}

function show(b, rev, skipHist) {
  last = { b, rev };
  const gross = b.quantity * b.unit_price, net = gross * (1 - b.discount);
  $("#result").classList.add("ready");
  countUp($("#rev"), rev);
  const max = Math.max(gross, net, rev) || 1;
  const vals = { gross, net, pred: rev };
  for (const k in vals) { $("#b-" + k).style.width = "0"; $("#v-" + k).textContent = money(vals[k]); }
  setTimeout(() => { for (const k in vals) $("#b-" + k).style.width = (vals[k] / max * 100) + "%"; }, 60);
  const diff = net ? (rev - net) / net * 100 : 0, chip = $("#chip");
  chip.textContent = `${diff >= 0 ? "▲" : "▼"} ${Math.abs(diff).toFixed(1)}% vs. discounted order value`;
  chip.className = "chip " + (diff >= 0 ? "up" : "down");
  if (!skipHist) { hist.unshift({ b, rev }); hist = hist.slice(0, 6); localStorage.setItem("hist", JSON.stringify(hist)); renderHist(); }
}

function renderHist() {
  $("#hist").innerHTML = hist.map((h, i) => `<li data-i="${i}"><div>${ICON[h.b.product_category] || ""} ${h.b.product_category} · ${h.b.quantity} × ${money(h.b.unit_price)}
    <small>${h.b.region} · ${h.b.payment_method} · ${h.b.discount * 100 | 0}% off · ${h.b.order_date}</small></div><strong>${money(h.rev)}</strong></li>`).join("");
}
$("#hist").addEventListener("click", e => {
  const li = e.target.closest("li"); if (!li) return;
  const { b, rev } = hist[li.dataset.i];
  qty.value = b.quantity; $("#price").value = b.unit_price; disc.value = Math.round(b.discount * 100); syncDisc();
  $("#date").value = b.order_date;
  for (const n of ["product_category", "region", "payment_method"]) {
    const r = form.querySelector(`input[name=${n}][value="${b[n]}"]`); if (r) r.checked = true;
  }
  show(b, rev, true); window.scrollTo({ top: 0, behavior: "smooth" });
});
$("#clear").addEventListener("click", () => { hist = []; localStorage.removeItem("hist"); renderHist(); });
renderHist();

form.addEventListener("submit", async e => {
  e.preventDefault();
  const fd = new FormData(form);
  const b = {
    quantity: parseInt(fd.get("quantity")), unit_price: parseFloat(fd.get("unit_price")),
    discount: disc.value / 100, product_category: fd.get("product_category"),
    region: fd.get("region"), payment_method: fd.get("payment_method"), order_date: fd.get("order_date")
  };
  if (!(b.quantity > 0 && b.quantity <= 1000)) return toast("Quantity must be between 1 and 1000");
  if (!(b.unit_price > 0)) return toast("Enter a valid unit price");
  if (!b.order_date) return toast("Pick an order date");

  const btn = $("#go"); btn.classList.add("busy");
  try {
    const r = await fetch(API + "/predict", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(b) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(Array.isArray(j.detail) ? j.detail.map(d => d.msg).join(", ") : j.detail || "Server error");
    show(b, j.predicted_revenue);
  } catch (err) {
    toast(err.message === "Failed to fetch" ? "Can't reach the server. Please try again in a moment." : err.message);
  } finally { btn.classList.remove("busy"); }
});

// API status pill (free hosts can take a while to wake up)
async function ping() {
  const s = $("#status"), t = setTimeout(() => { s.dataset.s = "wait"; $("#stxt").textContent = "Waking up server…"; }, 2500);
  try {
    const r = await fetch(API + "/api/health"); if (!r.ok) throw 0;
    s.dataset.s = "ok"; $("#stxt").textContent = "API online";
  } catch { s.dataset.s = "off"; $("#stxt").textContent = "API offline"; setTimeout(ping, 8000); }
  finally { clearTimeout(t); }
}
ping();

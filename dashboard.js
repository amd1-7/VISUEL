// WARIBANA - JS 
"use strict";

// DA - CSS
const DS = {
  c : {
    bg:           "#07090f",
    white:        "#ffffff",
    platinumGray: "#424141",
    marengo:      "#5b5b65",
    subGray:      "#96969d",
    lightGray:    "#d0d0da",
    springGreen:  "#15ffab",
    persian:      "#01b894",
    malachite:    "#2acf56",
    frosty:       "#0ac5ef",
    azure:        "#1796ec",
    electrician:  "#3a86fe",
    violet:       "#6d5ce8",
    bluePurple:   "#8338ec",
    amber:        "#ffbe0c",
    orange:       "#fa5607",
    deepPink:     "#ff006e",
    deepCoral:    "#ff3c3c",
    thrush:       "#00cec9",
    cyan:         "#00fff0",
    yelloworange: "#e96e12",
    techotech:    "#1f2a33",
  },

  f: {
    inter:        "'Inter', sans-serif",
    martianMono:  "'Martian Mono', monospace",
    fragmentMono: "'Fragment Mono', monospace",
  },

  alpha(hex, a) {
    const r = parseInt(hex.slice(1,3), 16);
    const g = parseInt(hex.slice(3,5), 16);
    const b = parseInt(hex.slice(5,7), 16);
    return `rgba(${r},${g},${b},${a})`;
  },

  vGrad(ctx, top, bottom) {
    const g = ctx.createLinearGradient(0, 0, 0, ctx.canvas.height);
    g.addColorStop(0, top);
    g.addColorStop(1, bottom);
    return g;
  },

  fmt: (n) => Number(n).toLocaleString("fr-FR"),
  
  // Jeu de palettes
  viridis(n) {
    const stops = [
      [68,  1, 84],
      [58, 82,139],
      [32,144,140],
      [94,201, 98],
      [253,231, 37],
    ];
    return Array.from({ length: n }, (_, i) => {
      const t  = (i / Math.max(n - 1, 1)) * (stops.length - 1);
      const lo = stops[Math.floor(t)];
      const hi = stops[Math.min(Math.ceil(t), stops.length - 1)];
      const f  = t - Math.floor(t);
      return `rgba(
        ${Math.round(lo[0] + (hi[0]-lo[0])*f)},
        ${Math.round(lo[1] + (hi[1]-lo[1])*f)},
        ${Math.round(lo[2] + (hi[2]-lo[2])*f)},0.88)`;
    });
  },


  rocket(n) {
    const stops = [
      [  3,  2, 31],
      [ 88, 19, 96],
      [175, 42, 90],
      [232, 95, 56],
      [249,177, 90],
      [252,245,227],
    ];
    return Array.from({ length: n }, (_, i) => {
      const t  = (i / Math.max(n - 1, 1)) * (stops.length - 1);
      const lo = stops[Math.floor(t)];
      const hi = stops[Math.min(Math.ceil(t), stops.length - 1)];
      const f  = t - Math.floor(t);
      return `rgba(
        ${Math.round(lo[0] + (hi[0]-lo[0])*f)},
        ${Math.round(lo[1] + (hi[1]-lo[1])*f)},
        ${Math.round(lo[2] + (hi[2]-lo[2])*f)},0.9)`;
    });
  },

  magma(n) {
    const stops = [
      [  0,  0,  4],
      [ 40, 11, 84],
      [101, 21,110],
      [159, 42, 99],
      [212, 72, 66],
      [245,125, 21],
      [252,201, 38],
      [252,253,191],
    ];
    return Array.from({ length: n }, (_, i) => {
      const t  = (i / Math.max(n - 1, 1)) * (stops.length - 1);
      const lo = stops[Math.floor(t)];
      const hi = stops[Math.min(Math.ceil(t), stops.length - 1)];
      const f  = t - Math.floor(t);
      return `rgba(
        ${Math.round(lo[0] + (hi[0]-lo[0])*f)},
        ${Math.round(lo[1] + (hi[1]-lo[1])*f)},
        ${Math.round(lo[2] + (hi[2]-lo[2])*f)},0.9)`;
    });
  },

  ylGnBu(t) {
    const stops = [
      [255,255,217],
      [237,248,177],
      [199,233,180],
      [127,205,187],
      [ 65,182,196],
      [ 29,145,192],
      [ 34, 94,168],
      [ 12, 44,132],
    ];
    if (t <= 0.01) return `rgb(${stops[0].join(",")})`;
    const idx = t * (stops.length - 1);
    const lo  = stops[Math.floor(idx)];
    const hi  = stops[Math.min(Math.ceil(idx), stops.length - 1)];
    const f   = idx - Math.floor(idx);
    return `rgb(
      ${Math.round(lo[0] + (hi[0]-lo[0])*f)},
      ${Math.round(lo[1] + (hi[1]-lo[1])*f)},
      ${Math.round(lo[2] + (hi[2]-lo[2])*f)})`;
  },

  ocean(n) {
    const stops = [
      [ 72, 220, 106],
      [ 93, 210, 255],
      [ 44, 187, 231],
      [  1, 144, 254],
      [106, 113, 230],
      [106, 113, 229],
    ];
    return Array.from({ length: n }, (_, i) => {
      const t  = (i / Math.max(n - 1, 1)) * (stops.length - 1);
      const lo = stops[Math.floor(t)];
      const hi = stops[Math.min(Math.ceil(t), stops.length - 1)];
      const f  = t - Math.floor(t);
      return `rgba(
        ${Math.round(lo[0] + (hi[0]-lo[0])*f)},
        ${Math.round(lo[1] + (hi[1]-lo[1])*f)},
        ${Math.round(lo[2] + (hi[2]-lo[2])*f)},0.9)`;
    });
  },

  cherryCrayola(n) {
    const stops = [
      [237, 113,  28],
      [230,  85,  72],
      [214,  42, 140],
      [200,  14, 192],
      [219,   7, 240],
    ];
    return Array.from({ length: n }, (_, i) => {
      const t  = (i / Math.max(n - 1, 1)) * (stops.length - 1);
      const lo = stops[Math.floor(t)];
      const hi = stops[Math.min(Math.ceil(t), stops.length - 1)];
      const f  = t - Math.floor(t);
      return `rgba(
        ${Math.round(lo[0] + (hi[0]-lo[0])*f)},
        ${Math.round(lo[1] + (hi[1]-lo[1])*f)},
        ${Math.round(lo[2] + (hi[2]-lo[2])*f)},0.9)`;
    });
  },
};


Chart.defaults.animation.duration     = 1500;
Chart.defaults.animation.easing       = "easeOutQuart";
Chart.defaults.plugins.legend.display = false;
Chart.defaults.responsive             = true;
Chart.defaults.maintainAspectRatio    = false;


// ETAT 
let ROWS = null;
let ML   = null;
let PRED = null;

const FILTERS = {
  department: null,
  dow:        null,
  period:     null,
};

const FILTERS_ML = {
  dow:        null,
  department: null,
};

const CHARTS = {}; 

// DATA 
async function fetchData() {
  try {
    const resp = await fetch("../assets/dashboard_data.json");
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();
    const rows = data.rows || data;

    ML   = data.ml_results  || null;
    PRED = data.predictions || null;

    if (ML)   console.log(`ML chargé  meilleur modèle : ${ML.best_model}`);
    if (PRED) console.log(`Prédictions chargées  ${Object.keys(PRED).join(", ")}`);

    console.log(`WARIBANA — ${rows.product_name.length.toLocaleString()} lignes chargées`);

    if (!rows.is_organic) {
      rows.is_organic = rows.product_name.map(n =>
        /organic/i.test(n) ? 1 : 0
      );
    }

    if (!rows.period) {
      rows.period = rows.order_hour_of_day.map(h => {
        if (h >= 6  && h < 12) return "Matin";
        if (h >= 12 && h < 18) return "Après-midi";
        if (h >= 18 && h < 22) return "Soir";
        return "Nuit";
      });
    }

    return rows;
  } catch (err) {
    console.warn("JSON introuvable", err.message);
    return null;
  }
}

// HELPERS
function axisStyle(o = {}) {
  return {
    grid:   { color: o.noGrid ? "transparent" : "rgba(0,0,0,0.055)", drawBorder: false },
    border: { display: false },
    ticks:  {
      color:       o.tickColor || DS.c.platinumGray,
      font:        { family: o.mono ? DS.f.fragmentMono : DS.f.inter, size: o.size || 10 },
      maxRotation: o.rotation  || 0,
      padding:     6,
      callback:    o.fmt       || undefined,
    },
    title: o.label ? {
      display: true, text: o.label, color: DS.c.subGray,
      font: { family: DS.f.inter, size: 10 }, padding: { top: 6 },
    } : { display: false },
    ...(o.min !== undefined ? { min: o.min } : {}),
    ...(o.max !== undefined ? { max: o.max } : {}),
  };
}

function tooltipStyle(cb = {}) {
  return {
    backgroundColor: "rgba(255,255,255,0.97)",
    borderColor:     "rgba(0,0,0,0.09)",
    borderWidth:     1,
    padding:         { x: 12, y: 8 },
    titleColor:      DS.c.platinumGray,
    bodyColor:       DS.c.marengo,
    footerColor:     DS.c.subGray,
    titleFont:       { family: DS.f.inter,        size: 11, weight: "700" },
    bodyFont:        { family: DS.f.fragmentMono, size: 10 },
    footerFont:      { family: DS.f.fragmentMono, size: 9, style: "italic" },
    cornerRadius:    8,
    displayColors:   false,
    callbacks:       cb,
  };
}

function getCtx(cardId, graphClass) {
  const card = document.getElementById(cardId);
  if (!card) { console.warn(`#${cardId} introuvable`); return null; }
  const wrap = card.querySelector(graphClass);
  if (!wrap) { console.warn(`${graphClass} introuvable dans #${cardId}`); return null; }
  let canvas = wrap.querySelector("canvas");
  if (!canvas) {
    canvas = document.createElement("canvas");
    canvas.style.cssText = "width:100%;height:100%;display:block";
    wrap.appendChild(canvas);
  }
  return canvas.getContext("2d");
}

function getIdx() {
  const n = ROWS.product_name.length;
  const idx = [];
  for (let i = 0; i < n; i++) {
    if (FILTERS.department && ROWS.department[i] !== FILTERS.department) continue;
    if (FILTERS.dow  !== null && ROWS.order_dow[i] !== FILTERS.dow)      continue;
    if (FILTERS.period && ROWS.period[i] !== FILTERS.period)             continue;
    idx.push(i);
  }
  return idx;
}

function groupCount(idx, col) {
  const m = {};
  idx.forEach(i => { const v = ROWS[col][i]; m[v] = (m[v] || 0) + 1; });
  return m;
}

function topN(obj, n, asc = false) {
  return Object.entries(obj)
    .sort((a, b) => asc ? a[1] - b[1] : b[1] - a[1])
    .slice(0, n);
}

// KPIs

function renderKPIs(idx) {
  const n     = idx.length;
  const cards = document.querySelectorAll(".kpi-card");

  // Rayon + populaire
  const topAisle = topN(groupCount(idx, "aisle"), 1)[0];
  const aisleName = topAisle
    ? topAisle[0].charAt(0).toUpperCase() + topAisle[0].slice(1)
    : "—";
  if (cards[0]) cards[0].querySelector(".kpi-value").textContent = aisleName;

  // % Bio
  const bioPct = n
    ? (idx.filter(i => ROWS.is_organic[i] === 1).length / n * 100).toFixed(1)
    : 0;
  if (cards[1]) cards[1].querySelector(".kpi-value").textContent = bioPct + " %";

  // Délai entre deux commandes client
  const dArr = idx
    .filter(i => ROWS.days_since_prior_order[i] > 0)
    .map(i => ROWS.days_since_prior_order[i]);
  const avgD = dArr.length
    ? (dArr.reduce((a, b) => a + b, 0) / dArr.length).toFixed(1)
    : 0;
  if (cards[2]) cards[2].querySelector(".kpi-value").textContent = avgD + " j";

  // Réachat
  const rPct = n
    ? (idx.reduce((s, i) => s + ROWS.reordered[i], 0) / n * 100).toFixed(1)
    : 0;
  if (cards[3]) cards[3].querySelector(".kpi-value").textContent = rPct + " %";

  renderSparklines(idx);
}

function renderSparklines(idx) {
  const sparks = document.querySelectorAll(".kpi-spark");

  /* Rayon */
  if (sparks[0]) {
    const vals = topN(groupCount(idx, "aisle"), 5).map(([, v]) => v);
    miniChart(sparks[0], "bar", vals, DS.c.bluePurple, "sk0");
  }

  /* Bio */
  if (sparks[1]) {
    const vals = Array.from({ length: 7 }, (_, d) => {
      const di = idx.filter(i => ROWS.order_dow[i] === d);
      return di.length
        ? di.filter(i => ROWS.is_organic[i] === 1).length / di.length * 100
        : 0;
    });
    miniChart(sparks[1], "line", vals, DS.c.malachite, "sk1");
  }

  /* Délai commandes */
  if (sparks[2]) {
    const vals = Array.from({ length: 7 }, (_, d) => {
      const arr = idx
        .filter(i => ROWS.order_dow[i] === d && ROWS.days_since_prior_order[i] > 0)
        .map(i => ROWS.days_since_prior_order[i]);
      return arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0;
    });
    miniChart(sparks[2], "line", vals, DS.c.electrician, "sk2");
  }

  /* Réachat */
  if (sparks[3]) {
    const vals = Array.from({ length: 7 }, (_, d) => {
      const di = idx.filter(i => ROWS.order_dow[i] === d);
      return di.length
        ? di.filter(i => ROWS.reordered[i] === 1).length / di.length * 100
        : 0;
    });
    miniChart(sparks[3], "line", vals, DS.c.deepPink, "sk3");
  }
}

function miniChart(canvas, type, data, color, key) {
  if (CHARTS[key]) CHARTS[key].destroy();
  CHARTS[key] = new Chart(canvas.getContext("2d"), {
    type,
    data: {
      labels: data.map((_, i) => i),
      datasets: [{
        data,
        borderColor:     color,
        backgroundColor: type === "bar" ? DS.alpha(color, 0.65) : DS.alpha(color, 0.12),
        borderWidth:     1.5,
        fill:            type === "line",
        tension:         0.4,
        pointRadius:     0,
        borderRadius:    type === "bar" ? 5 : 0,
        barPercentage:   0.7,
      }],
    },
    options: {
      plugins:   { legend: { display: false }, tooltip: { enabled: false } },
      scales:    { x: { display: false }, y: { display: false } },
      animation: false,
    },
  });
}

// FILTRES
function buildFilterBar() {
  if (document.getElementById("filter-bar")) return;

  const anchor = document.querySelector(".chart-section");
  if (!anchor) return;

  const depts    = [...new Set(ROWS.department)].filter(Boolean).sort();
  const JOURS    = [
    { v:0, l:"Dimanche" }, { v:1, l:"Lundi"   }, { v:2, l:"Mardi"    },
    { v:3, l:"Mercredi" }, { v:4, l:"Jeudi"   }, { v:5, l:"Vendredi" },
    { v:6, l:"Samedi"   },
  ];
  const PERIODS  = ["Matin", "Après-midi", "Soir", "Nuit"];

  const SEL_CSS = `
    background: rgba(255,255,255,0.92);
    border: 1px solid #dadada;
    border-radius: 8px;
    padding: 5px 10px;
    min-width: 148px;
    font-family: 'Inter', sans-serif;
    font-size: 12px;
    font-weight: 500;
    color: #424141;
    cursor: pointer;
    outline: none;
    box-shadow: 0 1px 4px rgba(0,0,0,0.06);`;

  const BAR_CSS = `
    display: flex;
    align-items: flex-end;
    flex-wrap: wrap;
    gap: 16px;
    padding: 22px 35px 0 35px;
    margin-left: 92px;
    margin-top: 20px;
    margin-bottom: 35px`;

  const bar = document.createElement("div");
  bar.id = "filter-bar";
  bar.style.cssText = BAR_CSS;

  bar.innerHTML = `

    <!-- Filtres -->
    <span style="
      font-family:'Inter',sans-serif; font-size:9px; font-weight:600;
      letter-spacing:0.06em; color:#96969d; text-transform:uppercase;
      margin-bottom:8px; align-self:flex-end">
      Filtres
    </span>

    <!-- Départements -->
    <div style="display:flex;flex-direction:column;gap:4px">
      <label style="
        font-family:'Inter',sans-serif; font-size:9px; font-weight:600;
        letter-spacing:0.06em; color:#96969d; text-transform:uppercase"
        for="f-dept">Département</label>
      <select id="f-dept" style="${SEL_CSS}">
        <option value="">Tous les départements</option>
        ${depts.map(d =>
          `<option value="${d}">${d.charAt(0).toUpperCase() + d.slice(1)}</option>`
        ).join("")}
      </select>
    </div>

    <!-- Jour -->
    <div style="display:flex;flex-direction:column;gap:4px">
      <label style="
        font-family:'Inter',sans-serif; font-size:9px; font-weight:600;
        letter-spacing:0.06em; color:#96969d; text-transform:uppercase"
        for="f-dow">Jour</label>
      <select id="f-dow" style="${SEL_CSS}">
        <option value="">Tous les jours</option>
        ${JOURS.map(j => `<option value="${j.v}">${j.l}</option>`).join("")}
      </select>
    </div>

    <!-- Période -->
    <div style="display:flex;flex-direction:column;gap:4px">
      <label style="
        font-family:'Inter',sans-serif; font-size:9px; font-weight:600;
        letter-spacing:0.06em; color:#96969d; text-transform:uppercase"
        for="f-period">Période</label>
      <select id="f-period" style="${SEL_CSS}">
        <option value="">Toute la journée</option>
        ${PERIODS.map(p => `<option value="${p}">${p}</option>`).join("")}
      </select>
    </div>

    <!-- Réinitialiser -->
    <button id="f-reset" style="
      background: rgba(255,255,255,0.92);
      border: 1px solid #5b5b65;
      border-radius: 8px;
      padding: 6px 16px;
      font-family: 'Inter', sans-serif;
      font-size: 11px; font-weight: 600;
      letter-spacing: 0.06em;
      color: #424141; cursor: pointer;
      box-shadow: 0 1px 4px rgba(0,0,0,0.06);
      transition: background 0.15s;">
      Réinitialiser
    </button>`;

  anchor.parentNode.insertBefore(bar, anchor);

  // Actions sur filtres
  document.getElementById("f-dept").addEventListener("change", e => {
    FILTERS.department = e.target.value || null;
    refreshAll();
  });
  document.getElementById("f-dow").addEventListener("change", e => {
    FILTERS.dow = e.target.value !== "" ? +e.target.value : null;
    refreshAll();
  });
  document.getElementById("f-period").addEventListener("change", e => {
    FILTERS.period = e.target.value || null;
    refreshAll();
  });
  document.getElementById("f-reset").addEventListener("click", () => {
    FILTERS.department = null;
    FILTERS.dow        = null;
    FILTERS.period     = null;
    ["f-dept", "f-dow", "f-period"].forEach(id => {
      document.getElementById(id).value = "";
    });
    refreshAll();
  });
}

// CHARTS

// BestSellers
function chartBestSellers(idx) {

  const top    = topN(groupCount(idx, "product_name"), 10);
  const labels = top.map(([k]) => k);
  const values = top.map(([, v]) => v);
  const colors = DS.ocean(labels.length);
  const cfg = {
    barThickness: 16,
    borderRadius: { topRight: 7, bottomRight: 7 },
  };

  const ctx = getCtx("BestSeller", ".chart-card-lsw-graph");
  if (!ctx) return;

  if (CHARTS.A) {
    CHARTS.A.data.labels                      = labels;
    CHARTS.A.data.datasets[0].data            = values;
    CHARTS.A.data.datasets[0].backgroundColor = colors;
    CHARTS.A.update("active");
  } else {
    CHARTS.A = new Chart(ctx, {
      type: "bar",
      data: {
        labels,
        datasets: [{
          data:            values,
          backgroundColor: colors,
          borderRadius:    cfg.borderRadius,
          borderSkipped:   "left",
          barThickness:    cfg.barThickness,
        }],
      },
      options: {
        indexAxis: "y",
        layout: { padding: { right: 14 } },
        plugins: {
          tooltip: tooltipStyle({
            title: (i) => `#${i[0].dataIndex + 1}  ${i[0].label}`,
            label: (i) => `  ${DS.fmt(i.parsed.x)} commandes`,
          }),
        },
        scales: {
          x: axisStyle({
            label: "Commandes",
            mono:  true,
            fmt:   (v) => v >= 1000 ? (v / 1000).toFixed(0) + "k" : v,
          }),
          y: axisStyle({ noGrid: true, size: 10 }),
          y: {
            ticks: {
              callback: (value) => value + 1
            }
          }
        },
      },
    });
  }

  /* Observation */
  const info = document.querySelector("#BestSeller .chart-card-lsw-info");
  if (info && top[0]) info.innerHTML = `
    <p class="corps2" style="color:${DS.c.platinumGray}; margin-bottom:6px">
      ${top[0][0]}
    </p>
    <p class="description" style="color:${DS.c.subGray}; line-height:1.8">
      Produit le plus commandé :
      <strong style="color:${DS.c.platinumGray}">${DS.fmt(top[0][1])}</strong> commandes
      sur la sélection active.<br><br><br>
      <span style="color:${DS.c.persian}">Recommandation :</span><br>
      Les produits dominants sont le signe d'une popularité croissante
      dans ce magasin. Avisez donc selon ces engouements.
    </p>`;
}


// + Vendu / jour
function chartVenduParJour(idx) {

  const JOURS = ["Dimanche","Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi"];

  const top10 = topN(groupCount(idx, "product_name"), 10).map(([k]) => k);
  const M = {};
  top10.forEach(p => { M[p] = Array(7).fill(0); });
  idx.forEach(i => {
    const p = ROWS.product_name[i];
    if (M[p]) M[p][ROWS.order_dow[i]]++;
  });
  const maxV = Math.max(...top10.flatMap(p => M[p])) || 1;

  const card = document.getElementById("+Vendu par jour");
  if (!card) return;
  const wrap = card.querySelector(".chart-card-xls-graph");
  if (!wrap) return;
  wrap.innerHTML = "";

  const W  = wrap.offsetWidth  || 752;
  const H  = wrap.offsetHeight || 357;
  const mg = { top: 20, right: 10, bottom: 44, left: 185 };
  const rx = 4;
  const iW = W - mg.left - mg.right;
  const iH = H - mg.top  - mg.bottom;
  const cellW = iW / 7;
  const cellH = iH / top10.length;

  const svg = d3.select(wrap).append("svg")
    .attr("width",  "100%").attr("height", "100%")
    .attr("viewBox", `0 0 ${W} ${H}`)
    .attr("preserveAspectRatio", "xMidYMid meet");

  const g = svg.append("g")
    .attr("transform", `translate(${mg.left},${mg.top})`);
  let tip = document.getElementById("heatmap-tip");
  if (!tip) {
    tip = document.createElement("div");
    tip.id = "heatmap-tip";
    tip.style.cssText = `
      position: fixed;
      pointer-events: none;
      display: none;
      z-index: 9999;
      background: rgba(255,255,255,0.97);
      border: 1px solid rgba(0,0,0,0.09);
      border-radius: 8px;
      padding: 8px 12px;
      box-shadow: 0 4px 16px rgba(0,0,0,0.08);
      min-width: 160px;`;
    document.body.appendChild(tip);
  }

  const showTip = (event, prod, jour, v, t) => {
    tip.innerHTML = `
      <div style="
        font-family: ${DS.f.inter};
        font-size: 11px;
        font-weight: 700;
        color: ${DS.c.platinumGray};
        margin-bottom: 5px;">
        ${prod}
      </div>
      <div style="
        font-family: ${DS.f.fragmentMono};
        font-size: 10px;
        color: ${DS.c.marengo};
        margin-bottom: 3px;">
        ${jour}
      </div>
      <div style="
        font-family: ${DS.f.fragmentMono};
        font-size: 10px;
        color: ${DS.c.marengo};">
        ${DS.fmt(v)} commandes
      </div>
      <div style="
        margin-top: 6px;
        height: 3px;
        border-radius: 2px;
        background: rgba(0,0,0,0.06);">
        <div style="
          height: 3px;
          border-radius: 2px;
          width: ${(t * 100).toFixed(0)}%;
          background: ${DS.ylGnBu(Math.max(t, 0.15))};">
        </div>
      </div>`;

    tip.style.display = "block";
    moveTip(event);
  };

  const moveTip = (event) => {
    const x = event.clientX;
    const y = event.clientY;
    const offX = x + 180 > window.innerWidth ? -180 : 16;
    const offY = y + 120 > window.innerHeight ? -120 : 16;
    tip.style.left = (x + offX) + "px";
    tip.style.top  = (y + offY) + "px";
  };

  const hideTip = () => { tip.style.display = "none"; };

  top10.forEach((prod, pi) => {
    JOURS.forEach((jour, ji) => {
      const v = M[prod][ji];
      const t = v / maxV;

      g.append("rect")
        .attr("x",      ji * cellW + 1)
        .attr("y",      pi * cellH + 1)
        .attr("width",  cellW - 2)
        .attr("height", cellH - 2)
        .attr("rx",     rx)
        .attr("fill",   DS.ylGnBu(t))
        .style("cursor", "pointer")
        .on("mouseover", (event) => showTip(event, prod, jour, v, t))
        .on("mousemove", moveTip)
        .on("mouseleave", hideTip);

      if (cellH > 14) {
        g.append("text")
          .attr("x",           ji * cellW + cellW / 2)
          .attr("y",           pi * cellH + cellH / 2 + 4)
          .attr("text-anchor", "middle")
          .attr("font-size",   Math.min(10, cellH * 0.44))
          .attr("font-family", DS.f.fragmentMono)
          .attr("fill",        t > 0.55 ? "#fff" : DS.c.platinumGray)
          .attr("pointer-events", "none")
          .text(DS.fmt(v));
      }
    });
  });

  JOURS.forEach((j, i) => g.append("text")
    .attr("x",           i * cellW + cellW / 2)
    .attr("y",           iH + 28)
    .attr("text-anchor", "middle")
    .attr("font-size",   10).attr("font-family", DS.f.inter)
    .attr("fill",        DS.c.marengo)
    .text(j.slice(0, 3)));

  top10.forEach((p, i) => g.append("text")
    .attr("x",           -8).attr("y", i * cellH + cellH / 2 + 4)
    .attr("text-anchor", "end")
    .attr("font-size",   10).attr("font-family", DS.f.inter)
    .attr("fill",        DS.c.platinumGray)
    .text(p.length > 26 ? p.slice(0, 24) + "…" : p));

  /* Stats */
  const totByDay = Array(7).fill(0);
  idx.forEach(i => totByDay[ROWS.order_dow[i]]++);
  const peakDay  = JOURS[totByDay.indexOf(Math.max(...totByDay))];
  /* Observations */
  const info = card.querySelector(".chart-card-xls-info");
  if (info) info.innerHTML = `
    <p class="description" style="color:${DS.c.subGray}; line-height:1.8">
      Pic de commandes le
      <strong style="color:${DS.c.platinumGray}">${peakDay}</strong>
      sur la sélection active.
      Les blocs bleus foncés indiquent les volumes les plus élevés.
      <br><br>
      <span style="color:${DS.c.persian}">
      Recommandation :</span><br>
      Pensez à planifier les réassorts et les rotations par produit et par jour.
    </p>`;
}


// Départements commandent +
function chartDepartements(idx) {

  const sorted = topN(groupCount(idx, "department"), 8);
  const labels = sorted.map(([k]) => k.charAt(0).toUpperCase() + k.slice(1));
  const values = sorted.map(([, v]) => v);
  const total  = values.reduce((a, b) => a + b, 0);
  const COLORS = [
    DS.c.persian,   DS.c.azure,    DS.c.violet,  DS.c.amber,
    DS.c.deepPink,  DS.c.orange,   DS.c.thrush,  DS.c.malachite,
  ];
  const cutout = "62%";

  const ctx = getCtx("Departements achète le plus", ".chart-card-lsw-graph");
  if (!ctx) return;

  /* Total commandes (plugin) */
  const centerPlugin = {
    id: "centerLabel",
    afterDraw(chart) {
      const { ctx: c, chartArea: { top, right, bottom, left } } = chart;
      const cx = (left + right) / 2;
      const cy = (top  + bottom) / 2;
      c.save();
      c.textAlign = "center"; c.textBaseline = "middle";
      c.font      = `700 17px ${DS.f.fragmentMono}`;
      c.fillStyle = DS.c.platinumGray;
      c.fillText(DS.fmt(total), cx, cy - 8);
      c.font      = `400 9px ${DS.f.inter}`;
      c.fillStyle = DS.c.subGray;
      c.fillText("commandes totales", cx, cy + 10);
      c.restore();
    },
  };

  if (CHARTS.C) {
    CHARTS.C.data.labels                      = labels;
    CHARTS.C.data.datasets[0].data            = values;
    CHARTS.C.data.datasets[0].backgroundColor = COLORS.map(c => DS.alpha(c, 0.85));
    CHARTS.C.update("active");
  } else {
    CHARTS.C = new Chart(ctx, {
      type: "doughnut", plugins: [centerPlugin],
      data: {
        labels,
        datasets: [{
          data:            values,
          backgroundColor: COLORS.map(c => DS.alpha(c, 0.85)),
          borderColor:     "#ffffff",
          borderWidth:     2,
          hoverOffset:     10,
          hoverBorderWidth:0,
        }],
      },
      options: {
        cutout,
        plugins: {
          legend: {
            display:  true,
            position: "bottom",
            labels: {
              color:    DS.c.marengo,
              font:     { family: DS.f.inter, size: 9 },
              boxWidth: 8,
              padding:  6,
            },
          },
          tooltip: tooltipStyle({
            title: (i) => i[0].label,
            label: (i) => `  ${DS.fmt(i.parsed)} / ${(i.parsed / total * 100).toFixed(1)} %`,
          }),
        },
      },
    });
  }

  /* Observations */
  const info = document.getElementById("Departements achète le plus")
       ?.querySelector(".chart-card-lsw-info");
  if (info && sorted[0]) info.innerHTML = `
    <p class="description" style="color:${DS.c.subGray}; line-height:1.8">
      <strong style="color:${DS.c.platinumGray}">${sorted[0][0].charAt(0).toUpperCase() + sorted[0][0].slice(1)}</strong>
      représente <strong style="color:${DS.c.platinumGray}">
        ${(values[0] / total * 100).toFixed(1)} % </strong> des commandes.<br><br><br><br><br><br>
      <span style="color:${DS.c.persian}">
      Recommandation :</span><br>
      Filtrer en "Tous les départements" afin de visualiser le ou les départements les plus dominants (indicateur clé).
    </p>`;
}


// Ajouté en 1er
function chartAjouteEnPremier(idx) {

  const firstIdx = idx.filter(i => ROWS.add_to_cart_order[i] === 1);
  const top      = topN(groupCount(firstIdx, "product_name"), 10);
  const labels   = top.map(([k]) => k);
  const values   = top.map(([, v]) => v);
  const colors   = DS.ocean(labels.length);
  const ctx = getCtx("Ajouté en 1er", ".chart-card-lsw-graph");
  if (!ctx) return;

  if (CHARTS.D) {
    CHARTS.D.data.labels                      = labels;
    CHARTS.D.data.datasets[0].data            = values;
    CHARTS.D.data.datasets[0].backgroundColor = colors;
    CHARTS.D.update("active");
  } else {
    CHARTS.D = new Chart(ctx, {
      type: "bar",
      data: {
        labels,
        datasets: [{
          data:            values,
          backgroundColor: colors,
          borderRadius:    { topRight: 6, bottomRight: 6, topLeft: 6, bottomLeft: 6 },
          barThickness:    14,
        }],
      },
      options: {
        indexAxis: "x",
        layout: { padding: { right: 12 } },
        plugins: {
          tooltip: tooltipStyle({
            title: (i) => i[0].label,
            label: (i) => `Ajouté en 1er : ${DS.fmt(i.parsed.y)} fois`,
          }),
        },
        scales: {
          y: axisStyle({ mono: true, fmt: (v) => v >= 1000 ? (v/1000).toFixed(0)+"k" : v }),
          y: axisStyle({ noGrid: true}),
          x: {
            ticks: {
              callback: (value) => value + 1,
          x: axisStyle({ noGrid: true, size: 10 }),
            }
          }
        },
      },
    });
  }

  /* Observations */
  const info = document.getElementById("Ajouté en 1er")
               ?.querySelector(".chart-card-lsw-info");
  if (info && top[0]) info.innerHTML = `
    <p class="description" style="color:${DS.c.subGray}; line-height:1.8">
      <strong style="color:${DS.c.platinumGray}">${top[0][0]}</strong>
      est le premier
      <strong style="color:${DS.c.platinumGray}">${DS.fmt(top[0][1])}</strong> fois.
      <em>Il a du buzz.</em>
      <br><br><br><br><br><br>
      <span style="color:${DS.c.persian}">Recommandation :</span><br>
      Essentiel pour la mise en rayon prioritaire et les stratégies de cross-sell.
    </p>`;
}


// Rayons - commandés
function chartRayonsMoins(idx) {

  const bottom = topN(groupCount(idx, "aisle"), 10, /* asc= */ true);
  const labels = bottom.map(([k]) => k);
  const values = bottom.map(([, v]) => v);

  const card = document.getElementById("Rayons moins commandés");
  if (!card) return;
  const wrap = card.querySelector(".chart-card-lsw-graph");
  if (!wrap) return;
  wrap.innerHTML = "";

  const W        = wrap.offsetWidth  || 319;
  const H        = wrap.offsetHeight || 245;
  const mg       = { top: 6, right: 52, bottom: 12, left: 132 };
  const dotColor = DS.c.azure;
  const lineColor= DS.alpha("#219ebc", 0.40);

  const iW    = W - mg.left - mg.right;
  const iH    = H - mg.top  - mg.bottom;
  const maxV  = Math.max(...values) || 1;
  const rowH  = iH / labels.length;

  const svg = d3.select(wrap).append("svg")
    .attr("width",  "100%").attr("height", "100%")
    .attr("viewBox", `0 0 ${W} ${H}`)
    .attr("preserveAspectRatio", "xMidYMid meet");

  const g = svg.append("g")
    .attr("transform", `translate(${mg.left},${mg.top})`);

  labels.forEach((label, i) => {
    const v    = values[i];
    const xPos = (v / maxV) * iW;
    const y    = i * rowH + rowH / 2;

    g.append("line")
      .attr("x1", 0).attr("y1", y)
      .attr("x2", xPos).attr("y2", y)
      .attr("stroke",       lineColor)
      .attr("stroke-width", 1.5)
      .attr("stroke-dasharray", "3,3");

    g.append("circle")
      .attr("cx", xPos).attr("cy", y).attr("r", 5)
      .attr("fill",         dotColor)
      .attr("stroke",       "#ffffff")
      .attr("stroke-width", 1.5)
      .style("cursor", "pointer")
      .append("title").text(`${label} : ${DS.fmt(v)}`);

    g.append("text")
      .attr("x", xPos + 8).attr("y", y + 4)
      .attr("font-size",   8).attr("font-family", DS.f.fragmentMono)
      .attr("fill",        DS.c.marengo)
      .text(DS.fmt(v));

    g.append("text")
      .attr("x", -6).attr("y", y + 4)
      .attr("text-anchor", "end")
      .attr("font-size",   9).attr("font-family", DS.f.inter)
      .attr("fill",        DS.c.platinumGray)
      .text(label.length > 18 ? label.slice(0, 16) + "…" : label);
  });

  /* Observations */
  const info = card.querySelector(".chart-card-lsw-info");
  if (info && bottom[0]) info.innerHTML = `
    <p class="description" style="color:${DS.c.subGray}; line-height:1.8">
      <strong style="color:${DS.c.platinumGray}">${bottom[0][0].charAt(0).toUpperCase() + bottom[0][0].slice(1)}</strong>
      est le rayon le moins actif sur la sélection.<br><br><br><br><br>
      <span style="color:${DS.c.persian}">
      Recommandation :</span><br>
      Ces rayons représentent des opportunités de repositionnement
      ou de promotions ciblées pour augmenter leur visibilité (risque de stock dormant).
    </p>`;
}


// Taille du panier
function chartTaillePanier(idx) {

  const basket_size = {};
  idx.forEach(i => {
    const oid = ROWS.order_id[i];
    basket_size[oid] = (basket_size[oid] || 0) + 1;
  });
  const sizes = Object.values(basket_size).filter(s => s >= 1 && s <= 50);

  const NBINS = 30;
  const binW  = 50 / NBINS;
  const freq  = Array(NBINS).fill(0);
  sizes.forEach(s => {
    const b = Math.min(Math.floor(s / binW), NBINS - 1);
    freq[b]++;
  });

  const kde = freq.map((_, i) => {
    const w = freq.slice(Math.max(0, i - 2), i + 3);
    return w.reduce((a, b) => a + b, 0) / w.length;
  });

  const ctx = getCtx("Taille panier", ".chart-card-xls-graph");
  if (!ctx) return;

  const barGrad = DS.vGrad(ctx,
    DS.alpha(DS.c.bluePurple, 0.80),
    DS.alpha(DS.c.violet,     0.22)
  );
  const kdeColor = DS.c.yelloworange;

  if (CHARTS.F) {
    CHARTS.F.data.labels             = Array.from({ length: NBINS }, (_, i) => Math.round(i * binW));
    CHARTS.F.data.datasets[0].data   = freq;
    CHARTS.F.data.datasets[1].data   = kde;
    CHARTS.F.update("active");
  } else {
    CHARTS.F = new Chart(ctx, {
      type: "bar",
      data: {
        labels: Array.from({ length: NBINS }, (_, i) => Math.round(i * binW)),
        datasets: [
          // {
          //   label:           "Fréquence",
          //   data:            freq,
          //   backgroundColor: barGrad,
          //   borderRadius:    3,
          //   barPercentage:   0.85,
          //   categoryPercentage: 0.9,
          //   order:           2,
          // },
          {
            label:           "KDE",
            data:            kde,
            type:            "line",
            borderColor:     kdeColor,
            borderWidth:     2,
            backgroundColor: "transparent",
            tension:         0.5,
            pointRadius:     0,
            order:           1,
          },
        ],
      },
      options: {
        plugins: {
          tooltip: { enabled: false },
          legend: {
            display:  true,
            position: "top",
            labels: {
              color:    DS.c.marengo,
              font:     { family: DS.f.inter, size: 10 },
              boxWidth: 10,
            },
          },
        },
        scales: {
          x: axisStyle({ label: "Nombre de produits", mono: true }),
          y: axisStyle({ label: "Commandes" }),
        },
      },
    });
  }

  /* Stats */
  const mean   = sizes.length
    ? (sizes.reduce((a, b) => a + b, 0) / sizes.length).toFixed(1) : 0;
  const sorted = [...sizes].sort((a, b) => a - b);
  const median = sorted[Math.floor(sorted.length / 2)] || 0;
  /* Obseravations */
  const info   = document.getElementById("Taille panier")
                 ?.querySelector(".chart-card-xls-info");
  if (info) info.innerHTML = `
    <p class="description" style="color:${DS.c.subGray}; line-height:1.8">
      Moyenne : <strong style="color:${DS.c.platinumGray}">${mean} produit(s)</strong>
      / Médiane : <strong style="color:${DS.c.platinumGray}">${median} produit(s)</strong>.
      <br><br><br>
      La distribution est asymétrique à droite. *La taille du panier est globale.*
    </p>`;
}


// Sodas sur-représentés
function chartSodas(idx) {

  const JOURS   = ["Dimanche","Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi"];
  const GAP     = 30;

  const bevIdx = idx.filter(i => ROWS.department[i] === "beverages");
  const sodas  = Array(7).fill(0);
  const autres = Array(7).fill(0);
  bevIdx.forEach(i => {
    ROWS.aisle[i] === "soft drinks"
      ? sodas [ROWS.order_dow[i]]++
      : autres[ROWS.order_dow[i]]++;
  });

  const gap = sodas.map(v => v > 0 ? GAP : 0);

  const ctx = getCtx("soda-sur-representes", ".chart-card-xls-graph");
  if (!ctx) return;

  if (CHARTS.G) {
    CHARTS.G.data.datasets[0].data = autres;
    CHARTS.G.data.datasets[1].data = gap;
    CHARTS.G.data.datasets[2].data = sodas;
    CHARTS.G.update("active");
  } else {
    CHARTS.G = new Chart(ctx, {
      type: "bar",
      data: {
        labels: JOURS,
        datasets: [
          {
            label:           "Autres Boissons",
            data:            autres,
            backgroundColor: DS.alpha("#3A86FE", 0.82),
            borderRadius:    { topRight: 6, bottomRight: 6, topLeft: 6, bottomLeft: 6 },
            stack:           "bev",
          },
          {
            label:                "_gap",
            data:                 gap,
            backgroundColor:      "rgba(0,0,0,0)",
            borderColor:          "transparent",
            hoverBackgroundColor: "rgba(0,0,0,0)",
            stack:                "bev",
          },
          {
            label:           "Sodas",
            data:            sodas,
            backgroundColor: DS.alpha("#8338EC", 0.88),
            borderRadius:    { topRight: 6, bottomRight: 6, topLeft: 6, bottomLeft: 6 },
            stack:           "bev",
          },
        ],
      },
      options: {
        datasets: {
          bar: { barPercentage: 0.9, categoryPercentage: 0.8 },
        },
        plugins: {
          legend: {
            display:  true,
            position: "top",
            labels: {
              color:    DS.c.marengo,
              font:     { family: DS.f.inter, size: 10 },
              boxWidth: 10,
              filter: (item) => !item.text.startsWith("_"),
            },
          },
          tooltip: {
            ...tooltipStyle({
              title: (i) => i[0].label,
              label: (i) => {
                if (i.dataset.label.startsWith("_")) return null;
                return `${i.dataset.label} : ${DS.fmt(i.parsed.y)}`;
              },
            }),
            filter: (item) => !item.dataset.label.startsWith("_"),
          },
        },
        scales: {
          x: { grid: { display: false } },
          y: axisStyle({ label: "Nombre de commandes" }),
        },
      },
    });
  }

  /* Stats */
  const maxDay = JOURS[sodas.indexOf(Math.max(...sodas))];
  /* Observations */
  const info   = document.getElementById("soda-sur-representes")
                 ?.querySelector(".chart-card-xls-info");
  if (info) info.innerHTML = `
    <p class="description" style="color:${DS.c.subGray}; line-height:1.8">
      Les sodas sont le plus commandés le
      <strong style="color:${DS.c.platinumGray}">${maxDay}</strong>
      dans le rayon Boissons. Les sodas constituent une part stable et minoritaire du rayon 
      boissons face aux eaux et jus, sans pic majeur le weekend.
      <br><span style="color:${DS.c.persian}">Recommandation :</span><br>
      La consommation de sodas semble être une habitude de routine plutôt qu'un achat d'impulsion 
      lié à des événements festifs.
    </p>`;
}


// Top Rachetés
function chartTopRachetes(idx) {

  const sumR = {}, cntR = {};
  idx.forEach(i => {
    const p = ROWS.product_name[i];
    sumR[p] = (sumR[p] || 0) + ROWS.reordered[i];
    cntR[p] = (cntR[p] || 0) + 1;
  });

  const rates = Object.entries(cntR)
    .filter(([, c]) => c > 100)
    .map(([p, c]) => ({ p, rate: sumR[p] / c * 100, count: c }))
    .sort((a, b) => b.rate - a.rate)
    .slice(0, 10);

  const labels = rates.map(r => r.p);
  const values = rates.map(r => +r.rate.toFixed(1));
  const colors = DS.cherryCrayola(labels.length).reverse();

  const ctx = getCtx("top10-rachete", ".chart-card-xls-graph");
  if (!ctx) return;

  if (CHARTS.H) {
    CHARTS.H.destroy();
    CHARTS.H = null;
  }

  CHARTS.H = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [{
        data:            values,
        backgroundColor: colors,
        borderRadius:    { topRight: 6, bottomRight: 6 },
        borderSkipped:   "left",
        barThickness:    22,
      }],
    },
    options: {
      indexAxis: "y",
      layout: { padding: { right: 48 } },
      plugins: {
        tooltip: tooltipStyle({
          title:  (i) => "",
          label:  (i) => `  Taux de réachat : ${i.parsed.x} %`,
          footer: (i) => `  (${DS.fmt(rates[i[0].dataIndex]?.count)} commandes prises en compte)`,
        }),
      },
      scales: {
        x: axisStyle({
          label: "Taux de réachat (%)",
          mono:  true,
          fmt:   (v) => v + " %",
          max:   110,
        }),
        y: {
          ticks: { display: false },
          grid:  { display: false },
        },
      },
      animation: {
        onComplete() {
          const { ctx: c } = this;
          c.save();
          c.font         = `700 9px ${DS.f.fragmentMono}`;
          c.fillStyle    = DS.c.techotech;
          c.textBaseline = "middle";

          this.getDatasetMeta(0).data.forEach((bar, i) => {
            c.textAlign = "right";
            c.fillText(labels[i], bar.x - 10, bar.y);

            c.textAlign = "left";
            c.fillText(values[i] + " %", bar.x + 5, bar.y);
          });

          c.restore();
        },
      },
    },
  });

  const info = document.getElementById("top10-rachete")
               ?.querySelector(".chart-card-xls-info");
  if (info && rates[0]) info.innerHTML = `
    <p class="description" style="color:${DS.c.subGray}; line-height:1.8">
      <strong style="color:${DS.c.platinumGray}">${rates[0].p}</strong>
      affiche le taux de réachat le plus élevé :
      <strong style="color:${DS.c.platinumGray}">${rates[0].rate.toFixed(1)} %</strong>
      sur ${DS.fmt(rates[0].count)} commandes.<br>
      <span style="color:${DS.c.persian}">
      Recommandation :</span><br>
      Ce(s) produit(s) est(sont) le(s) pilier(s) de la fidélité. Une fois qu'un client commence à l'(es) acheter chez Waribana,
      il devient un utilisateur régulier => <em>Proposez des offres de rétention.</em>
    </p>`;
}


// MMACHINE LEARNING - MDOELES - PREDICTIONS
// Filtres ML Prédictions
function buildFilterBarML() {
  if (document.getElementById("filter-bar-ml")) return;

  const anchor = document.getElementById("predictions-ml");
  if (!anchor) return;

  const JOURS = [
    { v:0, l:"Dimanche" }, { v:1, l:"Lundi"    }, { v:2, l:"Mardi"    },
    { v:3, l:"Mercredi" }, { v:4, l:"Jeudi"    }, { v:5, l:"Vendredi" },
    { v:6, l:"Samedi"   },
  ];

  const SEL_CSS = `
    background:rgba(255,255,255,0.92);
    border:1px solid #dfdfdf; border-radius:8px;
    padding:5px 10px; min-width:148px;
    font-family:'Inter',sans-serif; font-size:12px; font-weight:500;
    color:#424141; cursor:pointer; outline:none;
    box-shadow:0 1px 4px rgba(0,0,0,0.06);`;

  const bar = document.createElement("div");
  bar.id = "filter-bar-ml";
  bar.style.cssText = `
    display:flex; align-items:flex-end; flex-wrap:wrap;
    gap:16px; padding:22px 35px 0 35px;
    margin-left:92px; margin-top:20px; margin-bottom:15px;`;

  bar.innerHTML = `
    <span style="
      font-family:'Inter',sans-serif; font-size:9px; font-weight:600;
      letter-spacing:0.06em; color:${DS.c.subGray}; text-transform:uppercase;
      margin-bottom:8px; align-self:flex-end;padding-bottom:2px;">
      Filtres prédictions
    </span>

    <div style="display:flex;flex-direction:column;gap:4px">
      <label style="
        font-family:'Inter',sans-serif; font-size:9px; font-weight:600;
        letter-spacing:0.06em; color:#96969d; text-transform:uppercase"
        for="ml-f-dow">Jour cible</label>
      <select id="ml-f-dow" style="${SEL_CSS}">
        ${JOURS.map(j => `<option value="${j.v}">${j.l}</option>`).join("")}
      </select>
    </div>

    <button id="ml-f-reset" style="
      background:rgba(255,255,255,0.92);
      border:1px solid ${DS.c.marengo};
      border-radius:8px;
      padding:6px 16px;
      font-family:'Inter',sans-serif;
      font-size:11px;
      font-weight:600;
      letter-spacing:0.06em;
      color:${DS.c.platinumGray};
      cursor:pointer;
      box-shadow:0 1px 4px rgba(0,0,0,0.06);">
      Réinitialiser
    </button>`;

  anchor.parentNode.insertBefore(bar, anchor);

  document.getElementById("ml-f-dow").addEventListener("change", e => {
    FILTERS_ML.dow = e.target.value !== "" ? +e.target.value : null;
    updateMLContext();
    refreshML();
  });

  document.getElementById("ml-f-reset").addEventListener("click", () => {
    FILTERS_ML.dow        = null;
    FILTERS_ML.department = null;
    document.getElementById("ml-f-dow").value = "";
    updateMLContext();
    refreshML();
  });
}

function updateMLContext() {
  const el = document.getElementById("ml-filter-context");
  if (!el) return;
  const JOURS = ['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi'];
  const parts = [];
  if (FILTERS_ML.dow !== null) parts.push(`${JOURS[FILTERS_ML.dow]}`);
  el.textContent = parts.length
    ? `Prédictions pour : ${parts.join("  ·  ")}`
    : "Prédictions | ensemble des données";
}



// PREDICTIONS
// Prédiction 1 - Susceptible d'être rachetés
function chartPredRachetes() {
  if (!PRED?.top_rachetes) return;

  const ctx = getCtx("pred-rachetes", ".chart-card-xls-graph");
  if (!ctx) return;

  const dept = FILTERS_ML.department;
  const data = Array.isArray(PRED.top_rachetes)
    ? PRED.top_rachetes
    : PRED.top_rachetes?.all ?? Object.values(PRED.top_rachetes)[0];

  if (!data?.length) return;

  const labels = data.map(r => r.product_name || r.product);
  const values = data.map(r => +(r.proba * 100).toFixed(1));
  const colors = DS.cherryCrayola(labels.length).reverse();

  if (CHARTS.PR) CHARTS.PR.destroy();

  CHARTS.PR = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [{
        data:            values,
        backgroundColor: colors,
        borderRadius:    { topRight: 6, bottomRight: 6 },
        borderSkipped:   "left",
        barThickness:    22,
      }],
    },
    options: {
      indexAxis: "y",
      layout: { padding: { right: 52 } },
      plugins: {
        tooltip: tooltipStyle({
          title: (i) => i[0].label,
          label: (i) => `Probabilité de rachat : ${i.parsed.x.toFixed(1)} %`,
        }),
      },
      scales: {
        x: axisStyle({ label: "Probabilité de rachat (%)", mono: true, fmt: (v) => v + " %", max: 100 }),
        y: { ticks: { display: false }, grid: { display: false } },
      },
      animation: {
        onComplete() {
          const { ctx: c } = this;
          c.save();
          c.font         = `700 9px ${DS.f.inter}`;
          c.fillStyle    = DS.c.platinumGray;
          c.textBaseline = "middle";
          this.getDatasetMeta(0).data.forEach((bar, i) => {
            c.textAlign = "right";
            c.fillText(labels[i], bar.x - 10, bar.y);
            c.textAlign = "left";
            c.fillText(values[i] + " %", bar.x + 5, bar.y);
          });
          c.restore();
        },
      },
    },
  });

  const info = document.getElementById("pred-rachetes")?.querySelector(".chart-card-xls-info");
  if (info) info.innerHTML = `
    <p class="description" style="color:${DS.c.subGray}; line-height:1.8">
      Produit #1 : <strong style="color:${DS.c.platinumGray}">${labels[0]}</strong>
      à <strong style="color:${DS.c.platinumGray}">${values[0]} %</strong>.<br>
      Prédictions calculées par <strong style="color:${DS.c.platinumGray}">XGBoost</strong>.
    </p>`;
}


// Prédiction 2 - Top produits par jour
function renderPredParJour() {
  if (!PRED?.par_jour) return;

  const card = document.getElementById("pred-par-jour");
  if (!card) return;
  const wrap = card.querySelector(".chart-card-xls-graph");
  if (!wrap) return;


  const JOURS_LIST = ['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi'];
  const dowFilter  = FILTERS_ML.dow;
  const joursAffiches = dowFilter !== null ? [JOURS_LIST[dowFilter]] : JOURS_LIST;
  const nbCols = joursAffiches.length;

  const COULEURS = [
    DS.c.persian, DS.c.azure,    DS.c.violet,
    DS.c.amber,   DS.c.deepPink, DS.c.orange, DS.c.malachite,
  ];

  wrap.innerHTML = `
    <div style="
      display:grid;
      grid-template-columns:repeat(${nbCols}, 1fr);
      gap:${nbCols === 1 ? "16px" : "8px"};
      height:100%; align-items:start; padding:8px 0;">

      ${joursAffiches.map(jour => {
        const ji      = JOURS_LIST.indexOf(jour);
        const couleur = COULEURS[ji];
        const produits = PRED.par_jour[jour] || [];

        return `
          <div style="display:flex;flex-direction:column;gap:6px">

            <div style="
              font-family:${DS.f.inter};
              font-size:${nbCols === 1 ? "13px" : "10px"};
              font-weight:700; color:${couleur};
              border-bottom:2px solid ${DS.alpha(couleur, 0.3)};
              padding-bottom:4px; text-align:center;">
              ${nbCols === 1 ? jour.toUpperCase() : jour.slice(0,3).toUpperCase()}
            </div>

            ${produits.map((p, rank) => `
              <div style="
                background:${DS.alpha(couleur, rank === 0 ? 0.1 : 0.04)};
                border-radius:6px;
                padding:${nbCols === 1 ? "8px 12px" : "6px 8px"};">

                <div style="
                  font-family:${DS.f.inter};
                  font-size:${nbCols === 1 ? "11px" : "9px"};
                  font-weight:600; color:${DS.c.platinumGray};
                  margin-bottom:3px;
                  white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                  ${rank === 0 ? "#1" : rank === 1 ? "#2" : "#3"} ${p.product}
                </div>

                <div style="height:3px;border-radius:2px;background:rgba(0,0,0,0.07)">
                  <div style="
                    height:3px;border-radius:2px;
                    width:${(p.proba*100).toFixed(0)}%;
                    background:${couleur}">
                  </div>
                </div>

                <div style="
                  font-family:${DS.f.fragmentMono};
                  font-size:8px; color:${DS.c.subGray};
                  margin-top:2px; text-align:right;">
                  ${(p.proba*100).toFixed(1)} %
                </div>
              </div>`
            ).join("")}
          </div>`;
      }).join("")}
    </div>`;
}

// Résultats des modèles
function renderMLScores() {
  if (!ML) return;

  const card = document.getElementById("ml-scores");
  if (!card) return;

  const modeles = {
    "XGBoost":   ML.xgboost,
    "LinearSVC": ML.linear_svc,
  };

  const COLORS = {
    "XGBoost":   DS.c.electrician,
    "LinearSVC": DS.c.yelloworange,
  };

  card.innerHTML = `
    <div style="
      display:flex; gap:16px; flex-wrap:wrap; padding:12px 0;">

      ${Object.entries(modeles).map(([nom, scores]) => {
        if (!scores) return "";

        const isBest = ML.best_model === nom ||
                       ML.best_model.toLowerCase().replace(/\s/g,"_") ===
                       nom.toLowerCase().replace(/\s/g,"_");
        const color  = COLORS[nom];
        const accPct = (scores.accuracy * 100).toFixed(1);
        const aucVal = scores.auc_roc.toFixed(3);

        return `
          <div style="
            flex:1; min-width:180px;
            border:1.5px solid ${isBest ? color : "#96969d"};
            border-radius:12px; padding:16px 20px;
            position:relative;
            margin-top: 30px;
            background:${isBest ? DS.alpha(color, 0.05) : "rgba(255,255,255,0.9)"}">

            ${isBest ? `
              <span style="
                position:absolute; top:-10px; right:12px;
                background:${color}; color:#fff;
                font-family:${DS.f.inter}; font-size:9px; font-weight:700;
                letter-spacing:0.08em; padding:2px 8px; border-radius:20px;">
                MEILLEUR
              </span>` : ""}

            <div style="
              font-family:${DS.f.inter}; font-size:13px; font-weight:700;
              color:${DS.c.platinumGray}; margin-bottom:14px;">
              ${nom}
            </div>

            <div style="margin-bottom:10px">
              <div style="
                display:flex; justify-content:space-between;
                font-family:${DS.f.inter}; font-size:10px;
                color:${DS.c.subGray}; margin-bottom:4px;">
                <span>Accuracy</span>
                <strong style="color:${DS.c.platinumGray}">${accPct} %</strong>
              </div>
              <div style="height:5px;border-radius:3px;background:rgba(0,0,0,0.07)">
                <div style="height:5px;border-radius:3px;width:${accPct}%;background:${color}"></div>
              </div>
            </div>

            <div>
              <div style="
                display:flex; justify-content:space-between;
                font-family:${DS.f.inter}; font-size:10px;
                color:${DS.c.subGray}; margin-bottom:4px;">
                <span>AUC-ROC</span>
                <strong style="color:${DS.c.platinumGray}">${aucVal}</strong>
              </div>
              <div style="height:5px;border-radius:3px;background:rgba(0,0,0,0.07)">
                <div style="height:5px;border-radius:3px;width:${(scores.auc_roc*100).toFixed(1)}%;background:${color}"></div>
              </div>
            </div>

          </div>`;
      }).join("")}
    </div>`;
}


// Courbe ROC
function chartROC() {
  if (!ML?.roc_curves) return;

  const ctx = getCtx("ml-roc", ".chart-card-xls-graph");
  if (!ctx) return;

  const COLORS = {
    "XGBoost":   DS.c.electrician,
    "LinearSVC": DS.c.yelloworange,
  };

  const calcAUC = (fpr, tpr) => {
    let a = 0;
    for (let i = 1; i < fpr.length; i++)
      a += (fpr[i] - fpr[i-1]) * (tpr[i] + tpr[i-1]) / 2;
    return a;
  };

  const subsample = (arr, n = 300) => {
    const step = Math.max(1, Math.floor(arr.length / n));
    return arr.filter((_, i) => i % step === 0);
  };

  const datasets = Object.entries(ML.roc_curves).map(([nom, curve]) => {
    const fpr    = subsample(curve.fpr);
    const tpr    = subsample(curve.tpr);
    const aucVal = calcAUC(curve.fpr, curve.tpr).toFixed(3);

    return {
      label:           `${nom}  (AUC = ${aucVal})`,
      data:            fpr.map((x, i) => ({ x, y: tpr[i] })),
      borderColor:     COLORS[nom] || DS.c.subGray,
      backgroundColor: "transparent",
      borderWidth:     2.5,
      pointRadius:     0,
      tension:         0.1,
      showLine:        true,
    };
  });

  datasets.push({
    label:       "Aléatoire  (AUC = 0.500)",
    data:        [{ x:0, y:0 }, { x:1, y:1 }],
    borderColor: "rgba(0,0,0,0.18)",
    borderDash:  [6, 4],
    borderWidth: 1,
    pointRadius: 0,
    showLine:    true,
  });

  if (CHARTS.ROC) CHARTS.ROC.destroy();

  CHARTS.ROC = new Chart(ctx, {
    type: "scatter",
    data: { datasets },
    options: {
      plugins: {
        legend: {
          display:  true,
          position: "bottom",
          labels: {
            color:    DS.c.marengo,
            font:     { family: DS.f.inter, size: 10 },
            boxWidth: 14,
          },
        },
        tooltip: tooltipStyle({
          title: () => "",
          label: (i) => `  FPR ${i.parsed.x.toFixed(2)}  ·  TPR ${i.parsed.y.toFixed(2)}`,
        }),
      },
      scales: {
        x: axisStyle({ label: "Taux de faux positifs", min: 0, max: 1 }),
        y: axisStyle({ label: "Taux de vrais positifs", min: 0, max: 1.02 }),
      },
    },
  });

  const bestAUC = ML.roc_curves[ML.best_model]
    ? calcAUC(ML.roc_curves[ML.best_model].fpr, ML.roc_curves[ML.best_model].tpr).toFixed(3)
    : "—";
  const info = document.getElementById("ml-roc")?.querySelector(".chart-card-xls-info");
  if (info) info.innerHTML = `
    <p class="description" style="color:${DS.c.subGray}; line-height:1.8">
      Meilleur modèle : <strong style="color:${DS.c.platinumGray}">${ML.best_model}</strong>
      * AUC <strong style="color:${DS.c.platinumGray}">${bestAUC}</strong>.<br>
      Plus la courbe s'approche du coin supérieur gauche, meilleur est le modèle.
    </p>`;
}


// XGBoost Importance des Features
function chartFeatureImportance() {
  if (!ML?.top_features) return;

  const ctx = getCtx("ml-features", ".chart-card-xls-graph");
  if (!ctx) return;

  const labels = ML.top_features.map(f => f.feature);
  const values = ML.top_features.map(f => +(f.importance * 100).toFixed(2));
  const colors = DS.ocean(labels.length);

  if (CHARTS.FI) CHARTS.FI.destroy();

  CHARTS.FI = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [{
        data:            values,
        backgroundColor: colors,
        borderRadius:    { topRight: 6, bottomRight: 6 },
        borderSkipped:   "left",
        barThickness:    18,
      }],
    },
    options: {
      indexAxis: "y",
      layout: { padding: { right: 50 } },
      plugins: {
        tooltip: tooltipStyle({
          title: (i) => i[0].label,
          label: (i) => `Importance : ${i.parsed.x.toFixed(2)} %`,
        }),
      },
      scales: {
        x: axisStyle({ label: "Importance (%)", mono: true, fmt: (v) => v + " %" }),
        y: { ticks: { display: false }, grid: { display: false } },
      },
      animation: {
        onComplete() {
          const { ctx: c } = this;
          c.save();
          c.font         = `700 9px ${DS.f.inter}`;
          c.fillStyle    = DS.c.platinumGray;
          c.textBaseline = "middle";
          this.getDatasetMeta(0).data.forEach((bar, i) => {
            c.textAlign = "left";
            c.fillText(labels[i], bar.x + 40, bar.y);
            c.textAlign = "left";
            c.fillText(values[i] + "%", bar.x + 5, bar.y);
          });
          c.restore();
        },
      },
    },
  });

  const info = document.getElementById("ml-features")?.querySelector(".chart-card-xls-info");
  if (info) info.innerHTML = `
    <p class="description" style="color:${DS.c.subGray}; line-height:1.8">
      Feature la plus déterminante :
      <strong style="color:${DS.c.platinumGray}">${labels[0]}</strong>
      (${values[0]} %).<br>
      Calculé par XGBoost sur le jeu de test.
    </p>`;
}

// REFRESH ML

function refreshML() {
  const fns = [
    ["MLScores",          renderMLScores],
    ["ROC",               chartROC],
    ["FeatureImportance", chartFeatureImportance],
    ["PredRachetes",      chartPredRachetes],
    ["PredParJour",       renderPredParJour],
  ];
  fns.forEach(([name, fn]) => {
    try { fn(); } catch (e) { console.error(`ML ${name} :`, e); }
  });
}


// REFRESH DATA

function refreshAll() {
  const idx     = getIdx();
  const counter = document.getElementById("f-count");
  if (counter) counter.textContent = DS.fmt(idx.length);

  renderKPIs(idx);

  const charts = [
    ["BestSellers",        () => chartBestSellers(idx)],
    ["VenduParJour",       () => chartVenduParJour(idx)],
    ["Departements",       () => chartDepartements(idx)],
    ["AjouteEnPremier",    () => chartAjouteEnPremier(idx)],
    ["RayonsMoins",        () => chartRayonsMoins(idx)],
    ["TaillePanier",       () => chartTaillePanier(idx)],
    ["Sodas",              () => chartSodas(idx)],
    ["TopRachetes",        () => chartTopRachetes(idx)],
  ];
  charts.forEach(([name, fn]) => {
    try { fn(); } catch (e) { console.error(`Chart ${name} :`, e); }
  });
}

// INIT

async function init() {
  ROWS = await fetchData();
  if (!ROWS) return;

  buildFilterBar();
  if (ML || PRED) buildFilterBarML();

  refreshAll();
  refreshML();
}

document.addEventListener("DOMContentLoaded", init);

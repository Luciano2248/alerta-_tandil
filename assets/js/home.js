/* =========================================================================
   ALERTA TANDIL — Home
   ========================================================================= */
(function () {
  const byDate = (list) => [...list].sort((a, b) => new Date(b.date) - new Date(a.date));
  const all = byDate(ARTICLES);
  const byCat = (key) => byDate(ARTICLES.filter((a) => a.category === key));
  const mostRead = [...ARTICLES].sort((a, b) => (b.reads || 0) - (a.reads || 0));

  /* ---------- Ticker ---------- */
  function ticker() {
    const items = ARTICLES.filter((a) => a.breaking);
    const list = (items.length ? items : all.slice(0, 4));
    const piece = list.map((a) =>
      `<a class="ticker__item" href="${articleUrl(a)}"><b>›</b>${esc(a.title)}</a>`).join("");
    return `<div class="ticker" id="ultimo">
      <div class="ticker__label">${icon("fire")} Último momento</div>
      <div class="ticker__viewport"><div class="ticker__track">${piece}${piece}</div></div>
    </div>`;
  }

  /* ---------- Hero ---------- */
  function hero() {
    const main = ARTICLES.find((a) => a.featured) || all[0];
    const side = all.filter((a) => a.id !== main.id).slice(0, 3);
    const dest = all.filter((a) => a.id !== main.id && !side.includes(a)).slice(0, 4);
    return `<section class="hero">
      <div class="container">
        <div class="hero__grid">
          <div class="hero__main">${card(main, "lg", { excerpt: true })}</div>
          <div class="hero__side">${side.map((a) => card(a, "sm", { excerpt: false })).join("")}</div>
        </div>
        <div class="destacadas">${dest.map((a) => card(a, "sm", { excerpt: false })).join("")}</div>
      </div>
    </section>`;
  }

  /* ---------- Bloque de sección (lead + lista) ---------- */
  function sectionBlock(key) {
    const arts = byCat(key);
    if (!arts.length) return "";
    const label = (CAT[key] && CAT[key].label) || key;
    const lead = arts[0];
    const rest = arts.slice(1, 5);
    const restHtml = rest.length
      ? `<div class="list-feed">${rest.map(listItem).join("")}</div>`
      : `<div></div>`;
    return `<section class="block" id="${key}">
      <div class="sec-head"><h2>${esc(label)}</h2><a href="#${key}">Ver más ›</a></div>
      <div class="grid-2">
        <div>${card(lead, "md", { excerpt: true })}</div>
        ${restHtml}
      </div>
    </section>`;
  }

  /* ---------- Sidebar ---------- */
  function sidebar() {
    const mr = mostRead.slice(0, 5).map((a) =>
      `<a href="${articleUrl(a)}"><span class="t">${esc(a.title)}</span></a>`).join("");
    return `<aside class="sidebar">
      <div class="widget">
        <div class="widget__head">Lo más leído</div>
        <div class="mostread">${mr}</div>
      </div>
      <div class="widget">
        <div class="wx-card">
          <div class="wx-top"><span class="wx-city">${icon("location")} Tandil</span><span>Hoy</span></div>
          <div class="wx-temp">9°</div>
          <div class="wx-desc">Despejado · Viento del SO</div>
          <div class="wx-row"><span>Mín 2°</span><span>Máx 14°</span><span>Hum 60%</span></div>
        </div>
      </div>
      <div class="widget">
        <div class="widget__head">Seguinos</div>
        <div class="fb-card">
          <div class="fb-card__top">${icon("facebook")} Alerta Tandil</div>
          <div class="fb-card__body">
            <p>Seguí la cobertura en vivo, enviá tus alertas y mantenete informado las 24 horas.</p>
            <a class="btn-block" href="${SITE.facebook}" target="_blank" rel="noopener">Ir a Facebook</a>
          </div>
        </div>
      </div>
      <div class="widget"><div class="ad-slot">Espacio publicitario<br>300 × 250</div></div>
    </aside>`;
  }

  /* ---------- Resultados de búsqueda ---------- */
  function searchResults(q) {
    const term = q.toLowerCase();
    const hits = all.filter((a) =>
      (a.title + " " + a.summary + " " + (a.tags || []).join(" ")).toLowerCase().includes(term));
    const grid = hits.length
      ? `<div class="grid-3">${hits.map((a) => card(a, "sm", { excerpt: false })).join("")}</div>`
      : `<p style="color:var(--muted);padding:10px 0 4px">No se encontraron resultados para tu búsqueda.</p>`;
    return `<section class="block" id="resultados" style="padding-top:26px">
      <div class="sec-head"><h2>Resultados: “${esc(q)}”</h2><a href="index.html">Limpiar ✕</a></div>
      ${grid}
    </section>`;
  }

  /* ---------- Render ---------- */
  function render() {
    mountChrome("portada");
    const params = new URLSearchParams(location.search);
    const q = params.get("q");

    const mainSections = ["policiales", "transito", "ciudad", "comunidad", "region", "deportes", "clima", "servicios"];
    const main = mainSections.map(sectionBlock).join("");

    const content = document.getElementById("content");
    content.innerHTML = `
      ${ticker()}
      ${q ? `<div class="container">${searchResults(q)}</div>` : ""}
      ${hero()}
      <div class="container">
        <div class="layout">
          <div class="main-col">${main}</div>
          ${sidebar()}
        </div>
      </div>`;

    // scroll a la sección si vino con hash
    if (location.hash && location.hash.length > 1) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    }
  }

  document.addEventListener("DOMContentLoaded", render);
})();

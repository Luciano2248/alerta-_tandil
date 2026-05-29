/* =========================================================================
   ALERTA TANDIL — Helpers de render compartidos (sin dependencias)
   ========================================================================= */

/* ---------- Íconos SVG ---------- */
const ICON_PATHS = {
  facebook: "M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.2c-1.2 0-1.6.7-1.6 1.5V12h2.7l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z",
  instagram: "M12 2.2c3.2 0 3.6 0 4.9.07 1.17.05 1.95.24 2.4.41.6.24 1.04.52 1.5.98.46.46.74.9.98 1.5.17.45.36 1.23.41 2.4.06 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.05 1.17-.24 1.95-.41 2.4-.24.6-.52 1.04-.98 1.5-.46.46-.9.74-1.5.98-.45.17-1.23.36-2.4.41-1.3.06-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.17-.05-1.95-.24-2.4-.41a4 4 0 0 1-1.5-.98 4 4 0 0 1-.98-1.5c-.17-.45-.36-1.23-.41-2.4C2.21 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.05-1.17.24-1.95.41-2.4.24-.6.52-1.04.98-1.5.46-.46.9-.74 1.5-.98.45-.17 1.23-.36 2.4-.41C8.4 2.21 8.8 2.2 12 2.2zm0 1.98c-3.15 0-3.52.01-4.76.07-.9.04-1.39.2-1.71.32-.43.17-.74.37-1.06.69-.32.32-.52.63-.69 1.06-.12.32-.28.81-.32 1.71-.06 1.24-.07 1.61-.07 4.76s.01 3.52.07 4.76c.04.9.2 1.39.32 1.71.17.43.37.74.69 1.06.32.32.63.52 1.06.69.32.12.81.28 1.71.32 1.24.06 1.61.07 4.76.07s3.52-.01 4.76-.07c.9-.04 1.39-.2 1.71-.32.43-.17.74-.37 1.06-.69.32-.32.52-.63.69-1.06.12-.32.28-.81.32-1.71.06-1.24.07-1.61.07-4.76s-.01-3.52-.07-4.76c-.04-.9-.2-1.39-.32-1.71a2.9 2.9 0 0 0-.69-1.06 2.9 2.9 0 0 0-1.06-.69c-.32-.12-.81-.28-1.71-.32-1.24-.06-1.61-.07-4.76-.07zm0 3.37A4.45 4.45 0 1 0 12 16.7a4.45 4.45 0 0 0 0-8.9zm0 7.34A2.89 2.89 0 1 1 12 9.1a2.89 2.89 0 0 1 0 5.78zm5.66-7.56a1.04 1.04 0 1 1-2.08 0 1.04 1.04 0 0 1 2.08 0z",
  whatsapp: "M.06 24l1.7-6.2A11.9 11.9 0 0 1 12 0a11.9 11.9 0 0 1 8.4 20.3A11.9 11.9 0 0 1 6.2 22.3L.06 24zM6.6 20l.4.2a9.9 9.9 0 0 0 5 1.4A9.9 9.9 0 1 0 2.1 11.7c0 1.8.5 3.6 1.5 5.1l.2.4-1 3.7L6.6 20zm11.4-5.6c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.3-.6.8-.8 1-.1.1-.3.2-.5.1-.7-.3-1.5-.7-2.1-1.3-.5-.5-.9-1.1-1.3-1.7-.1-.2 0-.4.1-.5l.4-.5c.1-.1.1-.3.2-.4 0-.2 0-.3 0-.4 0-.1-.6-1.5-.8-2-.2-.5-.4-.4-.6-.5h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3.9 2.5c.1.1 1.6 2.5 4 3.4.5.3 1 .4 1.3.5.6.2 1.1.2 1.5.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.4-.3z",
  twitter: "M18.2 2H21l-6.6 7.6L22 22h-6.8l-4.7-6.2L4.8 22H2l7-8.1L2 2h6.9l4.3 5.7L18.2 2zm-1.2 18h1.6L7 3.7H5.3L17 20z",
  search: "M15.5 14h-.8l-.3-.3a6.5 6.5 0 1 0-.7.7l.3.3v.8l5 5 1.5-1.5-5-5zm-6 0a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9z",
  menu: "M3 6h18v2H3zM3 11h18v2H3zM3 16h18v2H3z",
  clock: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm.5-13H11v6l5.2 3.1.8-1.3-4.5-2.7V7z",
  share: "M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81a3 3 0 1 0-3-3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9a3 3 0 0 0 0 6c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65a2.92 2.92 0 1 0 2.92-2.92z",
  link: "M3.9 12a3.1 3.1 0 0 1 3.1-3.1h4V7H7a5 5 0 1 0 0 10h4v-1.9H7A3.1 3.1 0 0 1 3.9 12zM8 13h8v-2H8v2zm5-6h4a3.1 3.1 0 0 1 0 6.2h-4V17h4a5 5 0 0 0 0-10h-4v2z",
  location: "M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z",
  fire: "M12 2s4 3.5 4 8a4 4 0 0 1-8 0c0-1 .3-1.8.3-1.8S7 9 7 11a5 5 0 1 0 10 0c0-5-5-9-5-9z",
};
function icon(name, cls) {
  const d = ICON_PATHS[name] || "";
  return `<svg class="ico ${cls||''}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
}

/* ---------- Colores de portada por categoría ---------- */
const CAT_COLORS = {
  policiales: ["#e0353b", "#9b1318"],
  transito:   ["#ff9a1f", "#c25e00"],
  clima:      ["#28b6d6", "#0d7a96"],
  ciudad:     ["#3f7fe0", "#1542a0"],
  region:     ["#2bb05a", "#146e34"],
  comunidad:  ["#9a5cf0", "#5b21b6"],
  deportes:   ["#19a89a", "#0b5d54"],
  servicios:  ["#66738a", "#353f52"],
};

/* Genera una portada SVG (data URI) con la identidad de Alerta Tandil */
function placeholderImage(article) {
  const cat = article.category || "ciudad";
  const [c1, c2] = CAT_COLORS[cat] || ["#2a2a2a", "#111111"];
  const label = ((CAT[cat] && CAT[cat].label) || cat).toUpperCase();
  // ángulo de gradiente variable según el id, para dar variedad en la grilla
  let h = 0; const id = article.id || label;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 360;
  const rad = (h / 360) * Math.PI * 2;
  const x2 = (50 + 50 * Math.cos(rad)).toFixed(1);
  const y2 = (50 + 50 * Math.sin(rad)).toFixed(1);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675">
<defs>
  <linearGradient id="g" x1="0%" y1="0%" x2="${x2}%" y2="${y2}%">
    <stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/>
  </linearGradient>
  <linearGradient id="d" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.45"/>
  </linearGradient>
</defs>
<rect width="1200" height="675" fill="url(#g)"/>
<g fill="none" stroke="#ffffff" stroke-opacity="0.13" stroke-width="16">
  <path d="M470 338 Q600 210 730 338 Q600 466 470 338 Z"/>
</g>
<circle cx="600" cy="338" r="52" fill="#ffffff" fill-opacity="0.14"/>
<circle cx="618" cy="320" r="12" fill="#ffffff" fill-opacity="0.22"/>
<rect width="1200" height="675" fill="url(#d)"/>
<text x="60" y="80" fill="#ffffff" fill-opacity="0.85" font-family="Arial, sans-serif" font-size="26" font-weight="700" letter-spacing="6">ALERTA TANDIL</text>
<rect x="60" y="556" width="64" height="9" fill="#ffc400"/>
<text x="60" y="624" fill="#ffffff" font-family="Arial, sans-serif" font-size="74" font-weight="800" letter-spacing="1">${label}</text>
</svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

const imgFor = (a) => a.image && a.image.trim() ? a.image : placeholderImage(a);
const articleUrl = (a) => `article.html?id=${encodeURIComponent(a.id)}`;
const esc = (s) => String(s == null ? "" : s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* ---------- Fechas en español ---------- */
function fmtDate(iso, opts) {
  const d = new Date(iso);
  return new Intl.DateTimeFormat("es-AR",
    opts || { day: "numeric", month: "long", year: "numeric" }).format(d);
}
function fmtTime(iso) {
  return new Intl.DateTimeFormat("es-AR", { hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
}
function timeAgo(iso) {
  const diff = (Date.now() - new Date(iso).getTime()) / 1000;
  if (diff < 60) return "hace instantes";
  if (diff < 3600) return `hace ${Math.floor(diff / 60)} min`;
  if (diff < 86400) return `hace ${Math.floor(diff / 3600)} h`;
  const days = Math.floor(diff / 86400);
  if (days === 1) return "ayer";
  if (days < 7) return `hace ${days} días`;
  return fmtDate(iso, { day: "numeric", month: "short" });
}
function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

/* ---------- Tag de categoría ---------- */
function catTag(category, inline) {
  const c = CAT[category] || { label: category, cls: "" };
  return `<span class="tag tag--${c.cls}${inline ? " tag--inline" : ""}">${esc(c.label)}</span>`;
}

/* ---------- Card ---------- */
/* size: 'lg' | 'md' | 'sm' | 'xs' ; opts: {excerpt, meta} */
function card(a, size, opts) {
  opts = opts || {};
  const showExcerpt = opts.excerpt !== false && (size === "lg" || size === "md");
  const meta = opts.meta === false ? "" : `
      <div class="card__meta">${icon("clock")}<span>${timeAgo(a.date)}</span></div>`;
  return `<a class="card card--${size || "sm"}" href="${articleUrl(a)}">
    <div class="card__media">${catTag(a.category)}
      <img loading="lazy" src="${imgFor(a)}" alt="${esc(a.title)}">
    </div>
    <div class="card__body">
      <h3 class="card__title">${esc(a.title)}</h3>
      ${showExcerpt ? `<p class="card__excerpt">${esc(a.summary)}</p>` : ""}
      ${meta}
    </div>
  </a>`;
}

/* Item horizontal con thumb chico (feed de lista) */
function listItem(a) {
  return `<a class="item" href="${articleUrl(a)}">
    <div class="item__media"><img loading="lazy" src="${imgFor(a)}" alt="${esc(a.title)}"></div>
    <div>
      ${catTag(a.category, true)}
      <h3 class="item__title">${esc(a.title)}</h3>
      <div class="card__meta">${icon("clock")}<span>${timeAgo(a.date)}</span></div>
    </div>
  </a>`;
}

/* ---------- Header (topbar + masthead + nav) ---------- */
function buildHeader(activeKey) {
  const today = capitalize(fmtDate(new Date().toISOString(), { weekday: "long", day: "numeric", month: "long", year: "numeric" }));
  const navItems = SECTIONS.map((s) => {
    const href = s.href || `index.html#${s.key}`;
    const active = s.key === activeKey ? " is-active" : "";
    return `<li><a class="${active.trim()}" href="${href}">${esc(s.label)}</a></li>`;
  }).join("");

  return `
  <div class="topbar">
    <div class="container">
      <div class="topbar__left">
        <span class="topbar__date">${today}</span>
        <span class="topbar__weather">${icon("location")} Tandil 9° · Despejado</span>
      </div>
      <div class="topbar__right">
        <a href="${SITE.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${icon("facebook")}</a>
        <a href="#" aria-label="Instagram">${icon("instagram")}</a>
        <a href="${SITE.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp">${icon("whatsapp")}</a>
        <a class="topbar__sub" href="#">Sumate al alerta</a>
      </div>
    </div>
  </div>

  <header class="masthead">
    <div class="container">
      <a class="brand" href="index.html" aria-label="${esc(SITE.name)} - Inicio">
        <span class="brand__logo"><img src="assets/img/logo.jpg" alt="Logo ${esc(SITE.name)}"></span>
        <span class="brand__text">
          <span class="brand__name">Alerta <b>Tandil</b></span>
          <span class="brand__tag">${esc(SITE.tagline)}</span>
        </span>
      </a>
      <div class="masthead__slot">Espacio publicitario</div>
      <div class="masthead__actions">
        <button class="iconbtn" id="searchBtn" aria-label="Buscar">${icon("search")}</button>
        <a class="live-btn" href="#ultimo"><span class="dot"></span> En vivo</a>
      </div>
    </div>
  </header>

  <nav class="nav" id="mainNav">
    <div class="container">
      <ul class="nav__list">${navItems}</ul>
      <span class="nav__spacer"></span>
      <button class="nav__search" id="searchBtn2" aria-label="Buscar">${icon("search")}</button>
      <button class="nav__toggle" id="navToggle" aria-label="Menú">${icon("menu")}</button>
    </div>
  </nav>`;
}

/* ---------- Footer ---------- */
function buildFooter() {
  const cols = [
    SECTIONS.slice(1, 5),
    SECTIONS.slice(5),
  ];
  const colHtml = (items) => items.map((s) =>
    `<li><a href="${s.href || `index.html#${s.key}`}">${esc(s.label)}</a></li>`).join("");

  return `
  <footer class="footer">
    <div class="container">
      <div class="footer__grid">
        <div>
          <span class="brand__name">Alerta <b>Tandil</b></span>
          <p>Diario digital de Tandil. Información local de policiales, tránsito, clima y comunidad, las 24 horas.</p>
          <div class="footer__social">
            <a href="${SITE.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${icon("facebook")}</a>
            <a href="#" aria-label="Instagram">${icon("instagram")}</a>
            <a href="${SITE.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp">${icon("whatsapp")}</a>
            <a href="#" aria-label="X">${icon("twitter")}</a>
          </div>
        </div>
        <div><h4>Secciones</h4><ul>${colHtml(cols[0])}</ul></div>
        <div><h4>Más</h4><ul>${colHtml(cols[1])}</ul></div>
        <div>
          <h4>Contacto</h4>
          <ul>
            <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
            <li><a href="${SITE.facebook}" target="_blank" rel="noopener">Escribinos por Facebook</a></li>
            <li>${esc(SITE.ciudad)}</li>
          </ul>
        </div>
      </div>
      <div class="footer__bar">
        <span>© ${new Date().getFullYear()} <b>Alerta Tandil</b> · Diario Digital. Todos los derechos reservados.</span>
        <span>Hecho en Tandil 🧉</span>
      </div>
    </div>
  </footer>`;
}

/* ---------- Interacciones comunes del header ---------- */
function wireHeader() {
  const nav = document.getElementById("mainNav");
  const toggle = document.getElementById("navToggle");
  if (toggle && nav) toggle.addEventListener("click", () => nav.classList.toggle("is-open"));
  const doSearch = () => {
    const q = prompt("Buscar en Alerta Tandil:");
    if (q && q.trim()) location.href = `index.html?q=${encodeURIComponent(q.trim())}#resultados`;
  };
  ["searchBtn", "searchBtn2"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", doSearch);
  });
}

/* Inserta header y footer en los contenedores correspondientes */
function mountChrome(activeKey) {
  const h = document.getElementById("site-header");
  const f = document.getElementById("site-footer");
  if (h) h.innerHTML = buildHeader(activeKey);
  if (f) f.innerHTML = buildFooter();
  wireHeader();
}

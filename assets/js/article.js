/* =========================================================================
   ALERTA TANDIL — Página de nota
   ========================================================================= */
(function () {
  const params = new URLSearchParams(location.search);
  const id = params.get("id");
  const article = ARTICLES.find((a) => a.id === id);

  function readingTime(a) {
    const words = (a.body || []).reduce((n, b) => n + (b.text || "").split(/\s+/).length, 0);
    return Math.max(1, Math.round(words / 200));
  }

  function bodyHTML(a) {
    return (a.body || []).map((b) => {
      if (b.type === "h2") return `<h2>${esc(b.text)}</h2>`;
      if (b.type === "quote") return `<blockquote>${esc(b.text)}</blockquote>`;
      return `<p>${esc(b.text)}</p>`;
    }).join("");
  }

  function shareBar() {
    const url = encodeURIComponent(location.href);
    const text = encodeURIComponent(article.title + " — Alerta Tandil");
    return `<div class="share">
      <a class="fb" target="_blank" rel="noopener" aria-label="Compartir en Facebook"
         href="https://www.facebook.com/sharer/sharer.php?u=${url}">${icon("facebook")}</a>
      <a class="wa" target="_blank" rel="noopener" aria-label="Compartir en WhatsApp"
         href="https://wa.me/?text=${text}%20${url}">${icon("whatsapp")}</a>
      <a class="tw" target="_blank" rel="noopener" aria-label="Compartir en X"
         href="https://twitter.com/intent/tweet?text=${text}&url=${url}">${icon("twitter")}</a>
      <button class="cp" id="copyLink" aria-label="Copiar enlace">${icon("link")}</button>
    </div>`;
  }

  function notFound() {
    document.getElementById("content").innerHTML = `<div class="container article-wrap">
      <div class="article" style="text-align:center;padding:40px 0">
        <h1 class="article__title">Nota no encontrada</h1>
        <p class="article__deck">La noticia que buscás no existe o fue movida.</p>
        <p style="margin-top:24px"><a class="btn-block" style="display:inline-block;padding:12px 28px" href="index.html">Volver a la portada</a></p>
      </div></div>`;
  }

  function render() {
    if (!article) { mountChrome("portada"); notFound(); return; }
    mountChrome(article.category);
    document.title = `${article.title} · Alerta Tandil`;

    const catLabel = (CAT[article.category] && CAT[article.category].label) || article.category;
    const related = ARTICLES
      .filter((a) => a.category === article.category && a.id !== article.id)
      .sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 3);
    const fallbackRelated = related.length ? related
      : [...ARTICLES].filter((a) => a.id !== article.id)
          .sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 3);
    const mostRead = [...ARTICLES].sort((a, b) => (b.reads || 0) - (a.reads || 0))
      .filter((a) => a.id !== article.id).slice(0, 5);

    const tagsHtml = (article.tags || []).map((t) =>
      `<a href="index.html?q=${encodeURIComponent(t)}#resultados">#${esc(t)}</a>`).join("");

    document.getElementById("content").innerHTML = `
    <div class="container article-wrap">
      <nav class="breadcrumb">
        <a href="index.html">Portada</a><span class="sep">›</span>
        <a href="index.html#${article.category}">${esc(catLabel)}</a>
      </nav>

      <article class="article">
        <div class="article__cat">${catTag(article.category, true)}</div>
        <h1 class="article__title">${esc(article.title)}</h1>
        <p class="article__deck">${esc(article.summary)}</p>

        <div class="article__meta">
          <span class="article__author">${esc(article.author || "Redacción Alerta Tandil")}</span>
          <span class="sep"></span>
          <span>${capitalize(fmtDate(article.date))} · ${fmtTime(article.date)} hs</span>
          <span class="sep"></span>
          <span>${icon("clock")} ${readingTime(article)} min de lectura</span>
          ${shareBar()}
        </div>

        <figure class="article__hero">
          <img src="${imgFor(article)}" alt="${esc(article.title)}">
        </figure>
        <div class="article__caption">${esc(article.summary)}</div>

        <div class="article__body">${bodyHTML(article)}</div>

        <div class="article__tags">${tagsHtml}</div>
      </article>

      <div class="article-foot">
        <div class="sec-head"><h2>Notas relacionadas</h2><a href="index.html#${article.category}">Ver más ›</a></div>
        <div class="grid-3">${fallbackRelated.map((a) => card(a, "sm", { excerpt: false })).join("")}</div>

        <div class="sec-head" style="margin-top:40px"><h2>Lo más leído</h2></div>
        <div class="list-feed">${mostRead.map(listItem).join("")}</div>
      </div>
    </div>`;

    const copy = document.getElementById("copyLink");
    if (copy) copy.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(location.href); copy.innerHTML = "✓"; setTimeout(() => copy.innerHTML = icon("link"), 1500); }
      catch (e) { prompt("Copiá el enlace:", location.href); }
    });

    window.scrollTo(0, 0);
  }

  document.addEventListener("DOMContentLoaded", render);
})();

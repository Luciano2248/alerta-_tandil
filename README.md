# Alerta Tandil — Diario Digital

Sitio de noticias local de Tandil con la identidad de **Alerta Tandil** (amarillo/negro)
y una estética inspirada en El Eco de Tandil.

## Cómo ejecutarlo

Necesitás tener Node.js instalado.

```bash
node server.js
```

Luego abrí **http://localhost:3000** en el navegador.
(También funciona con `npm start`.)

Para detener el servidor: `Ctrl + C`.

## Estructura

```
diario alerta/
├─ index.html            Portada
├─ article.html          Página de nota (lee ?id=)
├─ server.js             Servidor estático (Node, sin dependencias)
├─ assets/
│  ├─ css/styles.css     Estilos
│  ├─ img/logo.jpg       Logo
│  └─ js/
│     ├─ data.js         ← LAS NOTICIAS van acá
│     ├─ render.js       Helpers (header, footer, cards, portadas)
│     ├─ home.js         Lógica de la portada
│     └─ article.js      Lógica de la nota
```

## Cómo cargar / actualizar noticias

Las noticias están en [`assets/js/data.js`](assets/js/data.js), en el arreglo `ARTICLES`.
Cada noticia es un objeto. Para agregar una nueva, copiala arriba de todo:

```js
{
  id: "un-titulo-corto-sin-espacios",   // identificador único (slug)
  category: "policiales",                // policiales | transito | clima | ciudad | region | comunidad | deportes | servicios
  title: "Título de la noticia",
  summary: "Bajada / resumen en una o dos oraciones.",
  author: "Redacción Alerta Tandil",
  date: "2026-05-29T08:00:00",           // fecha y hora ISO
  featured: true,                        // true = nota principal de la portada
  breaking: true,                        // true = aparece en el ticker "Último momento"
  reads: 1000,                           // para el ranking "Lo más leído"
  tags: ["Tandil", "Etiqueta"],
  image: "",                             // (opcional) URL de una foto; vacío = portada generada
  body: [
    p("Primer párrafo."),
    h2("Un subtítulo"),
    p("Otro párrafo."),
    q("Una frase destacada / cita."),
  ],
}
```

> **Sobre Facebook:** el contenido de la página de Facebook no se puede leer
> automáticamente (requiere login y la API oficial con revisión de Meta). Por eso
> las noticias se cargan manualmente en `data.js`. Copiás el texto del posteo y,
> si querés, pegás la URL de la imagen en el campo `image`.

## Personalización rápida

- **Datos del medio** (nombre, redes, contacto): objeto `SITE` en `data.js`.
- **Secciones del menú:** arreglo `SECTIONS` en `data.js`.
- **Colores de marca:** variables `--brand`, `--ink`, etc. al inicio de `styles.css`.

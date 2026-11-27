# Cartas a los Reyes Magos

Web con **dos sobres** (Reyes 2027): la carta de **Adrián** (lacre rojo, lista de deseos en
tarjetas con foto + enlace a la tienda para que Andrea compre) y la de **Andrea** (lacre azul,
transcrita de su carta manuscrita, lista numerada sin enlaces). Se elige un sobre, se abre con
animación y aparece la carta. HTML + CSS + JS vanilla **sin build**, para GitHub Pages (aún sin
publicar). Textos y conversación en **español**.

## Archivos
- `config.js` — ÚNICO archivo de contenido: `cartas[]` (id, de, lacre, saludo, texto, despedida,
  posdata, formato `"tarjetas"|"lista"`, regalos `{nombre, nota, foto, enlace, destacado}`).
  `**x**` en el texto → `<strong>` (subrayado doble, como el «28» de Andrea). Todo con `textContent`.
- `app.js` — sobres desde `<template id="tpl-sobre">`, `rellenarCarta()`, `abrir(c, item)`, `mostrarCarta()`, `cerrar()`.
- `styles.css` — tokens en `:root`; colores de lacre por clase `.lacre-rojo/.lacre-azul` (vars `--lacre-luz/-tono/-sombra`).
- Grupos plegables (solo en "tarjetas"): `{ grupo, icono, regalos: [...] }` → `<details>` con
  miniaturas (`crearGrupo()` en app.js). Ahora: Perfumes, Relojes, Otros.
- Fotos en `assets/`. casio.com da 403 a curl/Playwright → el usuario pega las imágenes. Quitar
  `?srsltid=…` y rastros de búsqueda de los enlaces (Amazon → `amazon.es/dp/ASIN`).
- Orden de scripts: `config.js` → `app.js`. Subir `?v=N` (ahora 29) en `index.html` tras cambios.

## Animación de apertura
Web Animations API encadenadas (`await a.finished`), solo `transform`/`opacity`:
los otros sobres se retiran y el elegido se centra (FLIP sobre `.sobre-item`) → sello se agrieta y
se parte (`.mitad.izq/.der` con clip-path) → solapa `rotateX` 0→90°, pasa a `.detras` → 90→180° →
`.carta-mini` sube → el sobre cae mientras entra la carta (`#escena-carta`, capa fija con scroll).
Capas del sobre (z): fondo 1 < carta-mini 2 < bolsillo 3 < solapa 4 < sello 5.
Tamaños internos del sobre en `cqw` (`.sobre` es container). Flotado CSS en `.sobre-flota`, no en
`.sobre` (choca con WAAPI). Las animaciones JS van a `anims` y `cerrar()` las cancela.
`prefers-reduced-motion` se ignora a propósito (el Chrome del usuario lo reporta activo).

## Pruebas
Playwright de `../Lista_Compra/node_modules` con `chromium.launch({ channel: "chrome" })`, script
en el scratchpad. Los sobres flotan → `click({ force: true })`. Revisar 1280×800, 390×844 y 320×568.
`?carta=andrea` / `?carta=adrian` salta directo a una carta.

## Pendiente
- Publicada en GitHub Pages: repo `xWeke/Carta_Reyes` (Pages desde `main` / raíz).
  Commits y push solo a petición del usuario.

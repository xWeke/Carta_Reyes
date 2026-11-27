# Cartas a los Reyes Magos

Web pequeña (HTML + CSS + JS, sin build): dos sobres con sello de lacre bajo un cielo
estrellado, la carta de Adrián y la de Andrea. Al tocar un sello se rompe, se abre la solapa
y aparece la carta con su lista de deseos.

## Editar el contenido
Todo está en **`config.js`**, en `cartas`. Cada carta tiene textos y `regalos`:

- `formato: "tarjetas"` → foto + enlace a la tienda:
  `{ nombre: "Auriculares", foto: "assets/auriculares.jpg", enlace: "https://..." }`
- `formato: "lista"` → lista numerada: `{ nombre: "Gafas de sol", nota: "Hawkers" }`
- Grupo plegable (en "tarjetas"): `{ grupo: "Relojes", icono: "⌚", regalos: [ ... ] }`
- `destacado: true` resalta un deseo; `**texto**` en el cuerpo lo pone en negrita.

Tras cambiar algo, sube el `?v=N` en `index.html` (caché).

## Probar
Abre `index.html`. `index.html?carta=andrea` o `?carta=adrian` va directo a una carta.

## Publicar (GitHub Pages)
Repo público, Pages desde `main` / raíz. No hay build: `git push` y esperar ~1 min.

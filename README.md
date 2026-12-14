# Comercial Lafertte — sitio web

Sitio web informativo de **Comercial Lafertte**, distribuidora de Iquique, Chile.

## Objetivo
- Aparecer en Google al buscar el nombre de la empresa y "distribuidora Iquique".
- Mostrar las marcas y los productos que distribuye y los datos de contacto para empresas y posibles clientes.
- No es una tienda: no hay ventas en línea. El contacto es por WhatsApp, teléfono, correo y formulario de cotización.

## Contenido
- **Rubros:** abarrotes, confites, bebidas y otros productos. (También distribuyen cigarros, pero por decisión de la empresa no se mencionan en el sitio.)
- **Marcas que distribuye (como texto, sin logos de terceros):** Carozzi, Coca-Cola, CCU, Pepsi, entre otras.
- **Clientes objetivo:** almacenes y minimarkets, empresas, minería de Tarapacá y sector público.
- **Secciones sugeridas:** Inicio, Nosotros, Marcas, Clientes, Contacto.

## Datos pendientes (no inventar: dejar marcados)
- [TELÉFONO / WHATSAPP]
- [CORREO]
- [DIRECCIÓN EN IQUIQUE]
- [HORARIO]
- Fotos reales (bodega, camiones, equipo)

## Lineamientos técnicos y de diseño
- Sitio estático (HTML/CSS, mínimo JS), adaptado a celular y rápido.
- Pensado para publicarse con Cloudflare Pages o GitHub Pages y el dominio propio (.cl).
- SEO local: title y meta description, datos estructurados LocalBusiness, sitemap.xml y robots.txt.
- Colores tomados del logo: azul `#0305E7`, azul marino `#072971` y amarillo `#FEFE10`.
- Que no parezca hecho con IA: sin degradados morados, sin emojis, sin estadísticas ni testimonios inventados, textos concretos y animaciones mínimas.

## Cómo ver el sitio
- Abrir `index.html` directamente en el navegador, o
- desde esta carpeta, ejecutar `python3 -m http.server 8000` y entrar a http://localhost:8000

## Datos pendientes y publicación
Ver **PENDIENTES.md**: lista de todos los marcadores `[ENTRE CORCHETES]`, cómo activar el formulario (Formspree), el mapa, las fotos y cómo publicar con dominio .cl.

## Estructura
- `index.html`: el sitio (una sola página).
- `assets/css/styles.css`: estilos. Colores y tipografías al inicio del archivo.
- `assets/js/main.js`: menú móvil, enlaces de WhatsApp, formulario y animaciones.
- `assets/img/og-comercial-lafertte.png`: imagen que se ve al compartir el enlace en redes y WhatsApp.
- `favicon.ico`, `favicon-32x32.png`, `apple-touch-icon.png`, `assets/icons/`: íconos generados desde el logo.
- `robots.txt`, `sitemap.xml`, `site.webmanifest`, `404.html`, `_headers` (Cloudflare).

## Archivos
- `assets/logo/comercial-lafertte-logo.svg`: logo vectorial optimizado (24 KB; el original de 168 KB queda en el historial de git).
- `assets/logo/comercial-lafertte-logo-4000px.png`: PNG con fondo transparente.
- `assets/logo/comercial-lafertte-logo-fondo-blanco-4000px.png`: PNG con fondo blanco.
- `assets/logo/logo-original.png`: imagen original de referencia.

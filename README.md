# Comercial Lafertte — sitio web

Sitio web informativo de **Comercial Lafertte**, distribuidora de Iquique, Chile.

## Objetivo
- Aparecer en Google al buscar el nombre de la empresa y "distribuidora Iquique".
- Mostrar las marcas y los productos que distribuye y los datos de contacto para empresas y posibles clientes.
- No es una tienda: no hay ventas en línea. El contacto es por WhatsApp (canal principal), teléfono y correo. No hay formulario: por decisión de la empresa, las consultas van directo a WhatsApp.

## Contenido
- **Rubros:** abarrotes, confites, bebidas y otros productos. (También distribuyen cigarros, pero por decisión de la empresa no se mencionan en el sitio.)
- **Marcas en el sitio (con logo, en carrusel):** Carozzi, Costa, Ambrosoli, Arcor, CCU, Nestlé, Evercrisp y Colombina (en ese orden, pedido por Luciano). Para agregar una, se suma su logo en `assets/img/marcas/` (.webp y .png) y una línea `<li>` en la sección Marcas, con una altura propia en `styles.css` para que se vea del mismo tamaño que las demás.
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
Ver **PENDIENTES.md**: lista de todos los marcadores `[ENTRE CORCHETES]`, el mapa, las fotos y cómo publicar con dominio .cl.

## Estructura
- `index.html`: el sitio (una sola página).
- `assets/css/styles.css`: estilos. Colores y tipografías al inicio del archivo.
- `assets/js/main.js`: menú móvil, enlaces de WhatsApp y animaciones.
- `assets/fonts/`: tipografías Lora y Plus Jakarta Sans (licencia SIL OFL), alojadas en el mismo sitio para no depender de Google Fonts.
- `assets/img/`: fotos en .avif (la más liviana), .webp y .jpg; el navegador elige la que soporta. Los logos de marcas van en .webp con respaldo .png.
- `assets/img/og-lafertte-playa.jpg`: imagen que se ve al compartir el enlace en redes y WhatsApp, y la miniatura que puede mostrar Google (foto con dron de la carpa en la playa).
- `favicon.ico`, `favicon-32x32.png`, `apple-touch-icon.png`, `assets/icons/`: íconos generados desde el logo.
- `robots.txt`, `sitemap.xml`, `site.webmanifest`, `404.html`, `_headers` (Cloudflare).

## Archivos
- `assets/logo/comercial-lafertte-logo.svg`: logo vectorial optimizado (24 KB; el original de 168 KB queda en el historial de git).
- `assets/logo/comercial-lafertte-logo-4000px.png`: PNG con fondo transparente.
- `assets/logo/comercial-lafertte-logo-fondo-blanco-4000px.png`: PNG con fondo blanco.
- `assets/logo/logo-original.png`: imagen original de referencia.

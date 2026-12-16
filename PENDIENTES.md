# Datos pendientes del sitio

Lo que falta por validar está marcado en `index.html` con un comentario `[VALIDAR]`.

## 1. Datos del sitio

Ya están en el sitio: dominio **comercializadoralafertte.cl**, correo comercializadoralafertte@gmail.com, teléfono/WhatsApp +56 9 3545 4222, dirección (Av. Progreso 2000, Terminal Agropecuario, locales 26 a 28), más de 20 años de trayectoria, cobertura en toda la Región de Tarapacá y horario (lunes a domingo, 7:30 a 17:00).

## 2. Textos para validar o completar

| Marcador | Qué hacer |
|---|---|
| Sección "Cómo trabajamos" (marcada `[VALIDAR]`) | Los puntos son una propuesta. Dejar solo lo que realmente cumplen |

## 3. Razón social (opcional)

Se sacó del sitio por ahora: no es obligatoria porque el sitio no vende en línea. Si más adelante quieren mostrarla, va en el footer (bajo "Comercial Lafertte") y como `"legalName"` en los datos para Google (bloque JSON-LD del `<head>`).

## 4. Mapa

Ya apunta al Terminal Agropecuario, Avenida Progreso 2000. Si quieren el pin exacto de los locales 26 a 28: buscar el local en Google Maps → Compartir → Insertar un mapa → copiar solo el enlace que va en `src="..."` y pegarlo en el `<iframe>` del mapa.

## 5. Fotos

Ya están puestas dos fotos reales (en `assets/img/`, en formato .avif, .webp y .jpg): la carpa de Comercial Lafertte en la playa de Iquique, tomada con dron (portada), y camión rampla (Nosotros, con las personas borradas). La foto anterior de la portada (pallets en el patio, `bodega-pallets`) sigue guardada por si se quiere volver a usar. En "A quién abastecemos" va el logo. Para cambiar una foto, reemplaza el archivo manteniendo el mismo nombre y proporción 4:3.

## 6. Publicar con dominio .cl

**Cloudflare Pages (recomendado):** Workers & Pages → Create → Pages → conectar el repositorio de GitHub → sin comando de build, carpeta de salida `/` → Deploy. Luego en "Custom domains" agregar el dominio `.cl` y seguir las instrucciones de DNS.

**GitHub Pages:** Settings → Pages → Branch `main`, carpeta `/ (root)`. Para el dominio propio, escribirlo en "Custom domain" (GitHub crea el archivo `CNAME`) y apuntar los DNS del `.cl` según la guía de GitHub.

Después de publicar: dar de alta el sitio en Google Search Console, enviar `sitemap.xml` y crear o actualizar la ficha de Google Business Profile con la misma dirección y teléfono.

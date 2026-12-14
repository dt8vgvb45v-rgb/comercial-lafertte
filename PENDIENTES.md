# Datos pendientes del sitio

Todo lo que falta está escrito entre **[CORCHETES]**. Para encontrarlo, busca `[` en `index.html` (y en `robots.txt` y `sitemap.xml` para el dominio). Usa "Buscar y reemplazar todo" del editor: así se cambia en todos los lugares a la vez.

## 1. Datos de contacto (obligatorios antes de publicar)

| Marcador | Qué poner | Dónde aparece |
|---|---|---|
| `[WHATSAPP_NUMERO]` | Número solo con dígitos, con código de país, sin `+` ni espacios. Ej: `56912345678` | Botones de WhatsApp, enlace de llamada |
| `[TELÉFONO/WHATSAPP]` | El número como se lee. Ej: `+56 9 1234 5678` | Contacto, footer, datos para Google |
| `[CORREO]` | Correo comercial. Ej: `ventas@lafertte.cl` | Contacto, footer, datos para Google |
| `[DIRECCIÓN]` | Calle y número (la ciudad ya dice Iquique) | Contacto, datos para Google |
| `[HORARIO]` | Horario como lo leería un cliente. Ej: `Lunes a viernes, 8:30 a 18:00` | Contacto |
| `[HORARIO: formato Mo-Fr 08:30-18:00]` | El mismo horario en formato para Google. Ej: `Mo-Fr 08:30-18:00` | Datos estructurados (bloque JSON-LD en el `<head>`) |
| `[RAZÓN SOCIAL]` | Razón social legal | Footer, datos para Google |
| `[DOMINIO]` | El dominio sin `.cl`. Ej: si es `lafertte.cl`, reemplaza `[DOMINIO]` por `lafertte` | `index.html`, `robots.txt`, `sitemap.xml` |

## 2. Textos para validar o completar

| Marcador | Qué hacer |
|---|---|
| `[ZONAS DE COBERTURA: ej. Alto Hospicio, Pozo Almonte]` y `[ZONAS DE COBERTURA]` | Escribir las zonas donde despachan |
| `[AÑOS / DATO REAL: ...]` | Un dato real de trayectoria (desde cuándo operan, cómo partió). Si no quieren ponerlo, borrar la frase |
| `[OTRAS MARCAS]` | Agregar más marcas. Cada marca va en su propia línea `<li>Marca</li>` |
| `[DETALLAR OTRAS LÍNEAS: ...]` | Describir qué incluye "Otros productos de consumo masivo" |
| `[CONFIRMAR: si entregan en faena o en un punto de acopio]` | Ajustar el texto de faenas mineras |
| `[CONFIRMAR: modalidad de compra, ...]` | Ajustar el texto de instituciones públicas |
| `[PLAZO: por ejemplo, el mismo día hábil]` | El plazo real de respuesta a cotizaciones |
| Sección "Cómo trabajamos" (marcada `[VALIDAR]`) | Los 4 puntos son una propuesta. Dejar solo lo que realmente cumplen |
| Sección "Nosotros" | Confirmar que la frase sobre relaciones de largo plazo con clientes y proveedores los representa |

## 3. Formulario (Formspree)

1. Crear una cuenta gratis en https://formspree.io con el correo donde quieren recibir las cotizaciones.
2. Crear un formulario nuevo. Formspree entrega una dirección como `https://formspree.io/f/abcdwxyz`.
3. Reemplazar `[FORMSPREE_ID]` por el código final (en el ejemplo, `abcdwxyz`).
4. Mientras no esté configurado, el formulario muestra un aviso y sugiere usar WhatsApp o correo.

## 4. Mapa

Buscar la dirección en Google Maps → Compartir → Insertar un mapa → copiar solo el enlace que va en `src="..."` y pegarlo en el `<iframe>` del mapa (está marcado con `[MAPA]` en un comentario). Hoy muestra Iquique en general.

## 5. Fotos

Cada espacio para foto es un bloque `<figure class="photo ...">` con su nombre. Para reemplazarlo:

1. Guardar la foto en `assets/img/` (idealmente en formato `.webp` o `.jpg`, menos de 300 KB).
2. Reemplazar el bloque `<figure ...>...</figure>` completo por:

```html
<img class="photo-img" src="assets/img/bodega.jpg" alt="Bodega de Comercial Lafertte en Iquique" width="1600" height="1200" loading="lazy">
```

| Foto | Proporción | Tamaño mínimo |
|---|---|---|
| Bodega (portada) | 4:3 | 1600 × 1200 px |
| Equipo (Nosotros) | 4:5 | 1200 × 1500 px |
| Camión de reparto (A quién abastecemos) | 3:2 | 1800 × 1200 px |

En la foto de portada, quitar `loading="lazy"` para que cargue de inmediato.

## 6. Publicar con dominio .cl

**Cloudflare Pages (recomendado):** Workers & Pages → Create → Pages → conectar el repositorio de GitHub → sin comando de build, carpeta de salida `/` → Deploy. Luego en "Custom domains" agregar el dominio `.cl` y seguir las instrucciones de DNS.

**GitHub Pages:** Settings → Pages → Branch `main`, carpeta `/ (root)`. Para el dominio propio, escribirlo en "Custom domain" (GitHub crea el archivo `CNAME`) y apuntar los DNS del `.cl` según la guía de GitHub.

Después de publicar: dar de alta el sitio en Google Search Console, enviar `sitemap.xml` y crear o actualizar la ficha de Google Business Profile con la misma dirección y teléfono.

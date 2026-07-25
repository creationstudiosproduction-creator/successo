
# Sitio Web Agroindustrias Successo — Plan

Sitio institucional multi-página con TanStack Start, alineado al manual de marca Novigo Natura, con enfoque en experiencia visual innovadora y conversión (CTAs a contacto y ficha técnica en cada producto).

## 1. Identidad visual

Extraída del manual + logotipo SUCCESSO:
- Paleta: verdes Novigo (verde hoja `#8BC53F`, verde bosque `#3E7C2A`, verde claro `#C7E3A1`), marrón corporativo del wordmark (`#4A3B2A`), blanco hueso `#FAFAF7`, gris tierra `#6B6B63`.
- Tipografía: sans-serif geométrica moderna (Manrope/Outfit display, Inter cuerpo) cargada vía `<link>` en `__root.tsx`.
- Estilo gráfico: orgánico + científico. Blobs vegetales, líneas finas tipo "circuito biológico", micro-animaciones en scroll (fade+rise), fondos con gradientes verdes suaves y texturas hoja sutiles.
- Logo `SUCCESSO.webp` en header y footer (asset CDN vía lovable-assets).

## 2. Arquitectura (rutas TanStack)

```
/                     Home (hero + propuesta + soluciones destacadas + CTA)
/nosotros             Quiénes somos, misión, visión, valores, Grupo Novigo, equipo, certificaciones
/soluciones           Índice visual por categoría
/soluciones/$slug     Categoría (Sanidad, Nutrición y Bioestimulantes, Coadyuvantes,
                      Biorremediadores, Control Etológico, Rodenticidas, Pecuario)
/productos/$slug      Ficha de producto individual (estilo tarjeta de referencia adjunta)
/instructivos         Guías de uso (lavado, EPP, mezclas, aplicación)
/planes-de-manejo     Por cultivo
/testimoniales        Por cultivo
/blog                 Noticias / boletines / videos (índice)
/blog/$slug           Artículo
/contacto             Form + info + distribuidores + mapa + redes
```

Cada ruta con `head()` propio (title, description, og:title, og:description).

## 3. Home — secciones

1. Hero cinético: gradiente verde animado, headline "Desintoxicando el planeta", sub del manifiesto, CTAs "Ver soluciones" + "Contáctanos".
2. Manifiesto Successo.
3. Grid de categorías de soluciones (6 tarjetas con iconografía).
4. Bloque "Grupo Novigo Natura" (Chile, México, Guatemala).
5. Productos destacados (carrusel de fichas estilo referencia).
6. Franja de valores animada (Tenacidad · Innovación · Eficiencia · Respeto · Responsabilidad · Amor).
7. Testimoniales / cultivos con imágenes.
8. CTA final + formulario corto de contacto.

## 4. Fichas de producto (clave visual)

Replica y eleva el estilo del ejemplo Metaveria adjunto:
- Layout dos columnas: izquierda etiqueta de categoría + nombre nacional/internacional + botón verde "Descargar ficha técnica" + valoración; derecha tipo de formulación, descripción, aplicación, ingredientes activos (itálicas), plagas/enfermedades objetivo.
- Hover: elevación + acento verde. Tarjetas en grid con filtro por categoría y cultivo.
- Todos los productos listados se instancian como ficha; datos seed en `src/data/products.ts`. Productos sin ficha detallada quedan como "Próximamente ficha técnica".

## 5. Contacto y conversión — WhatsApp-first

Número corporativo único: **+502 2299 5800** (usado en todos los canales).

- **Formulario de contacto (Zod-validado):** nombre, empresa, email, país, cultivo, mensaje. Al enviar NO va a backend: arma un mensaje formateado y abre `https://wa.me/50222995800?text=<mensaje-encoded>` en pestaña nueva. Sin necesidad de Lovable Cloud.
- **Botón flotante WhatsApp** (fixed bottom-right) enlazando al mismo número, con tooltip "Escríbenos".
- **Botón "scroll to top"** (fixed bottom-right, apilado sobre el WA, aparece tras 400px de scroll) con animación smooth.
- CTA "Solicita asesoría" en header apunta a `/contacto`.
- Sección distribuidores con tarjetas por país (Guatemala HQ, Chile, México).
- Datos de contacto (dirección, email, redes) tomados del sitio actual de Novigo/Successo.

## 6. Componentes reutilizables

`Header` (nav sticky con logo), `Footer` (logo + enlaces + redes), `ProductCard`, `ProductSheet`, `CategoryTile`, `SectionHeading`, `CTAStrip`, `ValueMarquee`, `TestimonialCard`, `BlogCard`, `ContactForm` (WhatsApp handoff), `WhatsAppFab`, `ScrollToTopFab`.

## 7. Detalles técnicos

- Tailwind v4 tokens en `src/styles.css` (paleta Novigo + fuentes).
- Animaciones con `tw-animate-css` + Motion for React (hero, marquee, reveal on scroll).
- Imágenes: hero e ilustraciones generadas con `imagegen` (fotografía agrícola realista + gráficos vectoriales orgánicos), guardadas en `src/assets/`.
- Logo subido → pointer via `lovable-assets`.
- SEO: metadata única por ruta, JSON-LD Organization en Home, sitemap + robots.
- Sin backend en esta entrega (form 100% WhatsApp handoff).

## 8. Alcance de esta primera iteración

Todas las rutas con contenido real de los documentos, fichas para todos los productos listados en el brief, formulario WhatsApp funcional, FAB de WhatsApp y scroll-to-top, 3 posts de blog placeholder basados en los boletines PDF adjuntos.

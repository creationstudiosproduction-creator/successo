## Objetivo

Dar más profundidad visual al sitio con (1) teoría del color aplicada a la paleta Successo y (2) una capa de animación ligada al scroll que haga que los elementos aparezcan y se transformen conforme el usuario baja, tanto en desktop como en mobile, manteniendo el sitio rápido.

## 1. Teoría del color aplicada

Hoy existen 6 tokens de marca (`leaf`, `leaf-soft`, `leaf-deep`, `bark`, `earth`, `cream`). Se amplía a un sistema coherente construido sobre el verde de marca:

- **Escala del verde**: `leaf-50 … leaf-900` derivada en OKLCH manteniendo el hue de marca (~135), para tener jerarquía real en fondos, bordes, hovers y estados.
- **Complementario controlado**: un acento cálido (ámbar/terracota, hue opuesto al verde) usado solo como acento de conversión y micro-detalles (íconos, subrayados, badges), nunca en botones primarios — refuerza el CTA por contraste sin romper la identidad.
- **Análogos**: verde-lima y verde-azulado como tonos de apoyo para degradados orgánicos y blobs, evitando el look plano actual.
- **Neutrales tintados**: `cream`, `bark`, `earth` se recalibran para compartir un leve tinte cálido, de modo que blancos y grises "conversen" con el verde.
- **Ritmo de secciones**: se define una secuencia intencional de fondos (claro → crema → tinte verde muy bajo → oscuro bark) para que cada sección se sienta distinta al bajar, en vez de alternar solo blanco/crema.
- **Contraste**: todos los pares texto/fondo se mantienen ≥4.5:1 (respetando los arreglos de accesibilidad ya hechos).

## 2. Animaciones ligadas al scroll

Se agrega una capa de motion progresiva, basada en CSS nativo (rápido, sin JS por frame):

- **Scroll-driven animations nativas** (`animation-timeline: view()` / `scroll()`), con fallback al `IntersectionObserver` actual en navegadores sin soporte. Cero costo en el hilo principal.
- **Parallax suave** en imágenes de hero y secciones con imagen (desplazamiento y escala ligados al avance del viewport).
- **Transformación por scroll**: tarjetas y bloques que entran con desplazamiento + escala + ligera rotación orgánica, en vez del fade uniforme actual.
- **Barra de progreso de scroll** en el header, con degradado de la escala verde.
- **Header reactivo**: se compacta y gana fondo translúcido al bajar.
- **Contadores animados** en las estadísticas del hero (+30, 3, +15, 100%) al entrar en pantalla.
- **Revelado de títulos** por líneas/palabras en los `SectionHeading`.
- **Blobs orgánicos** que reaccionan al avance del scroll (deriva y cambio de tono dentro de la escala verde).
- **Mobile**: mismas animaciones pero con amplitudes reducidas, sin parallax pesado, y con los blobs limitados para no gastar GPU.
- **`prefers-reduced-motion`**: todo se desactiva, como ya se hace hoy.

## 3. Rendimiento

- Solo se animan `transform` y `opacity`; nada de `top/left/width`.
- Preferencia por animaciones scroll-driven de CSS sobre listeners de JS; el único JS nuevo es un pequeño hook para contadores y progreso, con `requestAnimationFrame` y pasivo.
- Sin librerías nuevas de animación (no se añade peso al bundle).
- `content-visibility` en secciones por debajo del pliegue para reducir el costo de pintado.
- Se conserva el LCP actual (preload del hero, `fetchPriority`) sin animar el elemento LCP.

## Detalles técnicos

- `src/styles.css`: nuevos tokens OKLCH en `:root` + mapeo en `@theme inline`; nuevos `@keyframes` y `@utility` para parallax, reveal por scroll y progreso; bloque `@supports (animation-timeline: view())` para la ruta nativa.
- `src/components/Reveal.tsx`: se amplía con variantes (`up`, `scale`, `tilt`, `mask`) manteniendo la API actual como default.
- Nuevos: `src/components/ScrollProgress.tsx`, `src/components/CountUp.tsx`, `src/hooks/useScrollProgress.ts`.
- `src/components/Header.tsx`: estado compacto + barra de progreso.
- `src/components/OrganicBlobs.tsx`: tonos de la nueva escala y reacción al scroll.
- Rutas (`index`, `soluciones`, `productos.$slug`, `nosotros`, `blog`, `contacto`, etc.): aplicación del ritmo de fondos y de las variantes de reveal.

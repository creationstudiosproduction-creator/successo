## Landing de conversión: Pack Suelo Sano

Crear una página pública en **/pack-suelo-sano**, dentro del sitio actual, dedicada exclusivamente a consultas y solicitudes por WhatsApp. No reemplazará la página de inicio ni modificará las demás páginas.

### 1. Diseño y recorrido

- Encabezado reducido con el logo de Successo y acceso a WhatsApp, sin el menú completo, según tu elección.
- Primera pantalla con **Pack Suelo Sano**, la imagen adjunta como protagonista, contenido del pack, precio y botón de solicitud visibles. Integrar la creatividad sin recortar textos ni envases; no regenerar productos con IA.
- Combinar la línea gráfica de la campaña con colores y tipografía del sitio: verde de marca, fondos claros y contraste marcado para los botones. Diseño compacto, sin recuadros decorativos alrededor de la experiencia principal.
- Mostrar **NOVICOR 100 SP · 5 kg + PENETRI 100 SL · 1 L**, **Q450**, comparación con **Q500 por separado** y **ahorro de Q50**. Los precios individuales del documento son Q350 y Q150 respectivamente.
- Explicar las funciones de cada producto por separado: corrección de dureza y pH del agua; cobertura, humectación y penetración de las aplicaciones. No presentar el pack como garantía de fertilidad del suelo, rendimiento o control de plagas.
- Preguntas frecuentes breves sobre contenido, precio, compatibilidad y aplicación, seguidas de un cierre con el mismo botón de WhatsApp.
- Pie sencillo con contacto institucional. En teléfonos, acceso persistente a WhatsApp sin tapar contenido ni duplicar el botón flotante habitual.

### 2. Conversión a WhatsApp

Todos los botones del pack dirigirán al **+502 2299 5800** con el mensaje:

> Hola Successo, me interesa el Pack Suelo Sano de Q450, que incluye NOVICOR 100 SP de 5 kg y PENETRI 100 SL de 1 L. Quisiera confirmar disponibilidad y opciones de entrega.

No habrá formulario ni pasos intermedios. Registrar el clic mediante el Pixel existente, identificando el pack; distinguir una apertura de WhatsApp de una venta o conversación confirmada.

### 3. Contenido responsable

- Usar el documento adjunto y las etiquetas vigentes como fuentes; mantener separadas las indicaciones de NOVICOR y PENETRI.
- No afirmar compatibilidad universal ni que ambos deban mezclarse entre sí en toda situación. Para mezclas concretas, invitar a consultar al equipo técnico.
- No inventar dosis de NOVICOR; dependen de la dureza del agua. Si se muestran dosis de PENETRI, conservar las unidades y métodos exactos del documento.
- No inventar testimonios, certificaciones del pack, stock, urgencia o resultados garantizados.
- **Impuestos, cobertura/costo de entrega y vigencia no fueron confirmados:** mostrarlos como condiciones a consultar por WhatsApp, sin asumir envío gratuito ni fechas límite.
- Mantener el correo vigente del sitio, **contacto@successo.bio**, en lugar del correo diferente del documento.

### 4. Buscadores y rendimiento

- Contenido legible desde el HTML, H1 único, título y descripción propios, canonical consistente con la configuración del sitio y metadatos sociales de la página.
- Datos estructurados del producto con contenido y precio verificables, sin inventar disponibilidad, reseñas ni condiciones comerciales. Preguntas frecuentes visibles y respuestas claras también para buscadores con IA.
- Incorporar la página al sitemap y añadir un enlace discreto desde Soluciones para que pueda descubrirse desde el sitio, sin añadir navegación distractora a la landing.
- Optimizar la creatividad adjunta en WebP con variantes según tamaño, conservando la legibilidad de sus textos y etiquetas. Usar imágenes originales de productos cuando haga falta, nunca envases inventados.
- Imagen principal con dimensiones explícitas, carga prioritaria y sin carga diferida; imágenes secundarias diferidas. Movimiento sutil, sin videos automáticos ni nuevas bibliotecas pesadas.
- Preparar esta página como HTML estático generado al publicar: sin consultas de datos ni llamadas propias al servidor para mostrar la oferta. Esto reduce el trabajo por visita ante campañas de alto tráfico.
- La optimización no garantiza posiciones en Google ni una cantidad específica de visitantes simultáneos; una capacidad numérica requiere pruebas sobre la versión publicada.

### 5. Verificación

- Revisar la página en teléfono y computadora: textos completos, imagen legible, precio visible, controles sin superposiciones y sin imágenes rotas.
- Probar todos los botones y comprobar número, mensaje y nombre del pack en el destino de WhatsApp, sin enviar mensajes reales.
- Comprobar metadatos, sitemap, ausencia de errores y generación del HTML estático; medir carga y estabilidad visual en la vista disponible.
- Publicar no está incluido: la página quedará lista para revisión antes de ponerla en línea.

### Detalles técnicos

- Nueva ruta `src/routes/pack-suelo-sano.tsx` y controles de solicitud reutilizables para mantener idéntico mensaje y seguimiento.
- Adaptar `__root.tsx` para que solo esta ruta use encabezado/pie de campaña; conservar siempre `<Outlet />` y mantener el resto del sitio intacto, incluida Empresa B.
- Reutilizar `waLink`, `pageHead`, los tokens semánticos y el Pixel existentes. Alojar la imagen optimizada mediante Lovable Assets.
- En `vite.config.ts`, conservar la entrada de servidor actual y habilitar prerender solo para `/pack-suelo-sano`, con descubrimiento automático desactivado. La versión instalada de la configuración es 2.25.3, compatible con esta opción.
- Registrar la estructura de campaña en `AGENTS.md` y las tareas en `roadmap.md` durante la implementación. El video institucional pendiente de Empresa B queda fuera de este trabajo.

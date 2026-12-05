# GoVenture — Adventure Starts with a Click.

Sales Landing Page (SLP) de **GoVenture**, construida como una aplicación React moderna, totalmente responsiva y fiel al archivo de diseño original (`goventure_sales_landing_page_en.html`), con animaciones de navegación, micro-interacciones en botones y elementos, y un flujo de cotización interactivo.

## Stack tecnológico

- **React 19** + **Vite 6** — desarrollo rápido y build optimizado.
- **Tailwind CSS 3.4** — con los tokens exactos del diseño original (colores `light-*`, tipografías, espaciados `gutter-*` / `section-*`, radios y tiempos de transición).
- **Motion (`motion/react`)** — animaciones de entrada al hacer scroll, transiciones de ruta, indicador activo con `layoutId`, acordeón animado, contadores, parallax y micro-interacciones con física de resorte.
- **React Router 7** — navegación SPA con scroll suave a secciones, rutas de detalle de paquetes, páginas legales, 404 y modal de cotización controlado por URL (`/quote`).
- **Fuentes autoalojadas** — `@fontsource/wix-madefor-display`, `@fontsource/instrument-sans`, `@fontsource/source-code-pro` y un subset local de **Material Symbols Outlined** (~312 KB en vez de 4 MB, conservando solo los 43 iconos usados y el eje `FILL`). No depende de CDNs externos.

## Comandos

```bash
npm install      # Instalar dependencias
npm run dev      # Servidor de desarrollo en http://localhost:5173
npm run build    # Build de producción en dist/
npm run preview  # Previsualizar el build de producción en http://localhost:4173
```

## Rutas

| Ruta | Descripción |
| --- | --- |
| `/` | Landing page completa (14 bloques del documento original, en el mismo orden). Soporta `/#about`, `/#packages`, `/#deals`, etc. |
| `/packages/:slug` | Detalle de paquete (`limitless`, `family`, `couples`) con highlights, itinerario día por día y tarjeta de reserva sticky. |
| `/quote` | Cotizador de 3 pasos. Abierto desde cualquier CTA se muestra como modal animado sobre la página actual (`?package=limitless&promo=EARLY15`). |
| `/privacy` | Política de Privacidad. |
| `/terms` | Términos del Servicio. |
| `*` | Página 404 con la identidad de GoVenture. |

## Animaciones e interactividad

- **Navegación**: barra de progreso de lectura en el header, píldora animada (`layoutId`) que sigue la sección activa o el hover, menú móvil desplegable con stagger, scroll suave compensando la altura del header sticky y transiciones animadas entre rutas (`AnimatePresence`).
- **Botones**: escala/elevación con resorte al hover y tap, barrido de brillo sutil y micro-animaciones contextuales en iconos (el avión despega en `flight_takeoff`, flechas se desplazan, `ads_click` pulsa).
- **Secciones**:
  - *Hero*: entrada escalonada, contadores animados (`45+`, `4.9/5`, `24/7`) y parallax suave en la imagen.
  - *Slogan Banner*: brújula que rota con el scroll.
  - *Tarjetas* (servicios, paquetes, ventajas, testimonios): revelado escalonado al entrar al viewport, elevación al hover, zoom de imagen y estrellas que aparecen en cascada.
  - *Click Guarantee*: halo pulsante en el rayo exclusivo.
  - *Deals*: códigos `EARLY15` y `CLICKGO150` copiables al portapapeles con notificación toast y acción directa "Apply".
  - *Process*: línea de ruta punteada que se dibuja entre los 5 pasos.
  - *FAQ*: acordeón con animación de altura y rotación de chevrón (múltiples preguntas abiertas como en el `<details>` original).
- **Cotizador**: cálculo en vivo de subtotal, descuento Early Bird 15% (valida paquete elegible y 60+ días de anticipación), crédito de $150 USD, anticipo del 25% y fecha límite de saldo (20 días antes de salida), validación de formulario y pantalla de confirmación con folio.
- **Accesibilidad**: respeta `prefers-reduced-motion` (`MotionConfig reducedMotion="user"`), foco visible, trampa de foco y cierre con `Escape` en el modal, atributos ARIA en acordeón y navegación.

## Estructura del proyecto

```text
src/
├── assets/              # Subset WOFF2 de Material Symbols + licencia
├── components/          # Navbar, Footer, MotionButton, Reveal, QuoteModal, QuoteWizard, Toast…
├── data/siteData.js     # Contenido fiel al HTML + itinerarios detallados
├── hooks/               # useActiveSection, useSectionNavigation
├── lib/                 # Variantes de Motion y utilidades de scroll/formato
├── pages/               # LandingPage, PackageDetailPage, LegalPage, NotFoundPage
├── sections/            # Las 12 secciones de la landing en orden exacto
├── App.jsx              # Router + transiciones + modal de cotización
└── main.jsx             # Entry point (BrowserRouter, MotionConfig, ToastProvider)
```

## Créditos de recursos

- Logo y favicon: extraídos y optimizados del HTML proporcionado.
- Fotografías: [Pexels](https://www.pexels.com) (hero costero) y [Unsplash](https://unsplash.com) (brújula, Patagonia, Santorini), libres de marcas de agua y servidas localmente en WebP.
- Tipografías e iconos: Google Fonts (OFL) y Material Symbols (Apache 2.0, ver `src/assets/MATERIAL_SYMBOLS_LICENSE.txt`).

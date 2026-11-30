# BLANKSIDE

**Tu espacio. Tu arte.** Catálogo de diseños personalizados aplicados sobre fotos reales de productos: camisetas, fundas de teléfono, posters, tazas y stickers. Demo académica sin backend ni pagos.

## Autor

- Gustavo Antonich ([@gustavoantonich](https://github.com/gustavoantonich))

## Capturas

| Modo claro · Explorar | Modo oscuro · Explorar |
| --- | --- |
| ![Explorar en modo claro](docs/capturas/explorar-claro.png) | ![Explorar en modo oscuro](docs/capturas/explorar-oscuro.png) |

| Mi Studio | Camiseta blanca en “Mirá cómo queda” |
| --- | --- |
| ![Mi Studio](docs/capturas/mi-studio.png) | ![Camiseta blanca en Mi Studio](docs/capturas/camiseta-blanca.png) |

## Qué hace

- **Explorar:** catálogo de diferentes diseños, con buscador, filtro por producto, tarjetas con vista previa sobre fotos reales y botón de favoritos.
- **Mi Studio:** carga de imágenes desde galería o cámara, vista previa en los 5 productos, elección de color solo para camiseta y taza (ambas usan la misma foto real en blanco, gris y negro), funda mostrada por su parte trasera con el arte impreso bajo el módulo de cámaras, taza reducida dentro de la miniatura para dejar ver el fondo, un fondo urbano y oscuro propio en cada producto, formulario completo (título, artista, categoría, descripción, precio, producto, color, tags y destacado) y publicación en el catálogo. Los diseños propios se guardan en `localStorage`.
- **Favoritos:** diseños guardados desde Explorar, con la misma vista previa aplicada al producto.
- **Tema:** interruptor arriba a la derecha para alternar entre modo normal (papel claro) y oscuro (tinta negra). La elección persiste en `localStorage`.
- **Estética:** tipografías Anton, Space Mono y Veteran Typewriter en todos los textos de estilo tag, más texturas callejeras en los bloques grandes que se adaptan al tema claro y al oscuro.
- **Sin backend ni pagos:** todo funciona con datos locales.

## Pestañas

| Pestaña | Contenido |
| --- | --- |
| Explorar | Catálogo, búsqueda, filtros por producto, favoritos y vista previa |
| Favoritos | Diseños guardados, con opción de quitarlos |
| Mi Studio | Carga de imagen, vista previa, color y publicación |

## Componentes Ionic usados

- `ion-card`, `ion-card-header`, `ion-card-content`, `ion-badge`, `ion-chip`
- `ion-searchbar`, `ion-segment`, `ion-select`, `ion-input`, `ion-textarea`
- `ion-button`, `ion-icon`, `ion-modal`, `ion-spinner`, `ion-list`, `ion-item`, `ion-toggle`

## Stack

- Ionic 8 + Angular 19 + TypeScript + SCSS
- Datos locales en JSON y preferencias en `localStorage`

## Cómo ejecutarlo

Requiere Node.js 20+ y npm.

```bash
git clone https://github.com/gustavoantonich/blankside.git
cd blankside
npm ci
npm start
```

Abrir `http://localhost:4200/`. Para generar el build de producción:

```bash
npm run build
```

El resultado queda en `dist/miApp`.

## Fuente de datos

- Catálogo base: [`src/assets/data/disenos.json`](src/assets/data/disenos.json).
- La URL se define en `src/environments/environment.ts` y `src/environments/environment.prod.ts` (`apiDisenos`).
- `DisenosService` combina ese JSON con los diseños propios de `MisDisenosService` y las imágenes de `FotosService`.
- Las portadas base son PNG en `src/assets/disenos/` (obtenidas de Wikipedia/Wikimedia para esta demo académica).
- Las fotos de producto están en `src/assets/productos/`. Las tres variantes de camiseta y las tres de taza salen de una misma foto cada una, teñida en blanco, gris y negro. La funda se muestra por su parte trasera (con el módulo de cámaras visible) y el sticker se pega sobre una pared con graffiti y stickers.
- Cada producto tiene un fondo propio, oscuro y urbano: ladrillo (`bg-camiseta.jpg`), mármol (`bg-taza.jpg`), callejón (`bg-funda.jpg`) y pared con graffiti (`poster.jpg`).

## Estructura principal

```
src/
  app/
    components/
      producto-preview/   Vista previa del arte sobre la foto real del producto
      theme-toggle/       Botón de modo claro/oscuro
    services/             DisenosService, MisDisenosService, FotosService, TemaService, cámara
    tab1/                 Explorar
    tab2/                 Mi Studio
    tab3/                 Favoritos
    tabs/                 Navegación con íconos propios
    models/               Modelo Diseno
  assets/
    data/                 JSON del catálogo
    disenos/              Portadas PNG de álbumes de hip hop
    productos/            Fotos reales, fondos temáticos y variantes de color de camiseta y taza
    fonts/                Anton, Space Mono y Veteran Typewriter
    icon/                 Íconos propios de las tabs
  environments/           URL del JSON en desarrollo y producción
  theme/                  Variables de color de ambos temas
```

## Cumplimiento de la consigna

| Indicador | Estado |
|---|---|
| Estructura y navegación (3 tabs, íconos propios) | Cumplido |
| Servicios JSON + URL en ambos `environments` + carga/error | Cumplido |
| 5 componentes Ionic distintos integrados con los datos | Cumplido |
| Repositorio, README con capturas y commits progresivos | Cumplido |
| Trabajo original | Cumplido |
| `IA.md` con el uso de IA | No incluido |

## Créditos

- Portadas de álbumes: Wikipedia / Wikimedia Commons, usadas solo en esta demo académica.
- Fotos de producto: [Unsplash](https://unsplash.com/) (licencia Unsplash).
- Variantes de camiseta: [BlankMockup](https://blankmockup.com/t-shirt-template/) (misma foto, tres colores).
- Variantes de taza: [PSDreams — Ceramic mug](https://psdreams.com/free-png/blank-apparel-and-merchandise-png-collection/ceramic-mug) (licencia PSDreams, uso personal y comercial). Misma foto de frente, teñida en blanco, gris y negro.
- Mockup de la funda (parte trasera): [Vecteezy — funda blanca aislada sobre fondo transparente](https://www.vecteezy.com/) (licencia Vecteezy Free, uso comercial con atribución).
- Fondos temáticos: [Unsplash](https://unsplash.com/) — ladrillo, mármol y callejón (licencia Unsplash).
- Fondo del sticker: [pared con graffiti y stickers en Unsplash](https://unsplash.com/photos/a-wall-covered-in-lots-of-graffiti-and-stickers-10v13qXe3II) (licencia Unsplash).
- Tipografías: Anton y Space Mono (Google Fonts); Veteran Typewriter (dafont, 100% free).
- Diseño de la interfaz y código: creados para este proyecto.

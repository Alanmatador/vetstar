# VetStar — Landing page

Sitio web de una sola página para **VetStar**, clínica veterinaria en Tlalnepantla, Estado de México.

## Tecnología

| Pieza | Elección | Por qué |
|---|---|---|
| Framework | **Astro 7** (salida estática) | Genera HTML puro: carga muy rápida, excelente SEO, 0 KB de JavaScript innecesario. Componentes reutilizables. |
| Estilos | CSS moderno con variables + estilos por componente | Sin dependencias, fácil de mantener, mobile-first. |
| Contenido | `src/data/site.ts` | Todo el texto editable en un solo archivo. |
| Tipografía | Nunito (auto-hospedada vía Fontsource) | No depende de Google Fonts; mejor privacidad y velocidad. |
| SEO | Meta tags, Open Graph, Schema.org `VeterinaryCare`, sitemap, robots.txt | Visibilidad en Google y vistas previas bonitas en WhatsApp/Facebook. |

## Estructura de carpetas

```
vetstar/
├── astro.config.mjs        # Configuración (dominio del sitio, sitemap)
├── package.json            # Dependencias y comandos
├── public/                 # Archivos que se copian tal cual
│   ├── favicon.svg
│   ├── og-image.png        # Imagen al compartir en redes (1200×630)
│   ├── robots.txt
│   └── images/             # Fotos del sitio
├── src/
│   ├── data/site.ts        # ★ TODO EL CONTENIDO EDITABLE
│   ├── layouts/
│   │   └── BaseLayout.astro  # <head>: SEO, Open Graph, datos estructurados
│   ├── components/         # Una sección = un componente
│   │   ├── Header.astro
│   │   ├── Hero.astro
│   │   ├── Servicios.astro
│   │   ├── Nosotros.astro      # Acerca de + Equipo
│   │   ├── Horarios.astro      # Con indicador "Abierto ahora"
│   │   ├── Promociones.astro
│   │   ├── Resenas.astro
│   │   ├── Contacto.astro      # Formulario → WhatsApp + mapa
│   │   ├── Footer.astro
│   │   └── WhatsAppButton.astro  # Botón flotante
│   ├── pages/
│   │   ├── index.astro     # Página principal (ensambla secciones)
│   │   └── 404.astro
│   └── styles/global.css   # Colores, tipografía, utilidades
└── docs/                   # Documentación del proyecto
```

## Uso local

Requisitos: [Node.js](https://nodejs.org) 22 o superior.

```bash
npm install       # instala dependencias (solo la primera vez)
npm run dev       # servidor de desarrollo → http://localhost:4321
npm run build     # genera el sitio final en /dist
npm run preview   # previsualiza /dist
```

## Antes de publicar

1. Busca `POR CONFIRMAR` en `src/data/site.ts` y valida esos datos con el cliente (horarios, servicios, promociones, equipo, coordenadas).
2. Cambia `site` en `astro.config.mjs` y la URL de `public/robots.txt` por el dominio real.
3. Sustituye la ilustración del Hero y la foto del equipo por fotos reales (formato `.webp`, menos de 200 KB).

## Documentación

- [`docs/01-formato-requerimientos.md`](docs/01-formato-requerimientos.md) — cuestionario para recolectar requerimientos y cómo elegir tecnología
- [`docs/02-documentacion-para-clientes.md`](docs/02-documentacion-para-clientes.md) — qué entregar al cliente
- [`docs/03-publicacion.md`](docs/03-publicacion.md) — dónde y cómo publicar
- [`docs/04-seo-y-mejoras-futuras.md`](docs/04-seo-y-mejoras-futuras.md) — SEO, metadatos y hoja de ruta
- [`docs/05-prompt-mejorado.md`](docs/05-prompt-mejorado.md) — versión mejorada del prompt original

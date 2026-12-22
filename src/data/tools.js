// Catálogo de software (herramientas para creadores).
//
// Funciona como src/data/games.js: aquí van los datos que NO cambian con el idioma y los
// textos están en src/i18n/locales/<idioma>.js, dentro de `toolsData.<slug>`.
//
// `url` es opcional: si falta (herramienta aún sin publicar), la ficha enlaza a `devlog`.
// Para añadir una herramienta: agrega un objeto aquí, pon su imagen en
// src/assets/tools/<slug>/ y sus textos en `toolsData.<slug>` de cada idioma.
import { t, locale } from '@/i18n'
import pixelattoCover from '@/assets/tools/pixelatto/cover-anim.webp'
import pixelattoCoverStill from '@/assets/tools/pixelatto/cover.webp'
import pixelattoDemo from '@/assets/tools/pixelatto/demo.webp'
import pixelattoDemoStill from '@/assets/tools/pixelatto/demo-still.webp'
import tikeCover from '@/assets/tools/tike/cover.webp'
import tikeDemo from '@/assets/tools/tike/demo.webp'

export const tools = [
  {
    slug: 'pixelatto',
    title: 'Pixelatto',
    status: 'available', // clave de common.statuses
    tone: 'pixelatto', // clase .tone-<tone> de sus entradas del devlog (main.css)
    // Animaciones WebP; las `...Still` son las versiones fijas para "reducir movimiento"
    cover: pixelattoCover,
    coverStill: pixelattoCoverStill,
    demo: pixelattoDemo, // solo en la página de software
    demoStill: pixelattoDemoStill,
    // Cada herramienta vive en su propio subdominio. Recibe el código de idioma activo.
    url: (code) => `https://pixelatto.interblugames.com/?lang=${code}`,
  },
  {
    slug: 'tike',
    title: 'Tike',
    status: 'inDevelopment',
    tone: 'tike',
    cover: tikeCover,
    coverStill: tikeCover, // la portada y las pantallas no se mueven
    demo: tikeDemo, // cuatro pantallas de la app
    demoStill: tikeDemo,
    // Sin `url` todavía: la ficha enlaza a su entrada del devlog (slug del archivo .md)
    devlog: '2026-12-22-tike',
  },
]

export const getTool = (slug) => tools.find((tool) => tool.slug === slug)

/** Devuelve la herramienta con sus textos en el idioma activo (usar dentro de un `computed`). */
export function localizeTool(tool) {
  const text = (key) => t(`toolsData.${tool.slug}.${key}`)
  return {
    ...tool,
    url: tool.url?.(locale.value),
    status: t(`common.statuses.${tool.status}`),
    localTitle: text('localTitle'),
    summary: text('summary'),
    features: text('features'),
    coverAlt: text('coverAlt'),
    demoAlt: tool.demo ? text('demoAlt') : '',
  }
}

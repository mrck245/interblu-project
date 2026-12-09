<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import GameCard from '@/components/GameCard.vue'
import PostCard from '@/components/PostCard.vue'
import ToolFeature from '@/components/ToolFeature.vue'
import { games, featuredGame, localizeGame } from '@/data/games'
import { tools, localizeTool } from '@/data/tools'
import { posts } from '@/lib/devlog'
import { t, localePath } from '@/i18n'
import heroGame from '@/assets/games/tulips/play-hero.webp'
import heroGameStill from '@/assets/games/tulips/still-meadow.webp'

const featured = computed(() => localizeGame(featuredGame))
const featuredShot = computed(() => featured.value.screenshots[0])
const featuredTool = computed(() => localizeTool(tools[0]))
const latestPosts = computed(() => posts.value.slice(0, 3))
const otherGames = computed(() =>
  games.filter((g) => g.slug !== featuredGame.slug).map(localizeGame),
)

// Efecto "foco": cuando la sección del juego destacado cruza el centro de la pantalla,
// adopta el tema del juego (p. ej. TULIPS en negro y morado) y las demás secciones se
// oscurecen un poco. Fuera del centro se ve con el tono normal del inicio.
// El observador solo avisa al cruzar la línea central (sin cálculos en cada scroll).
const featuredSection = ref(null)
const spotlit = ref(false)
let observer = null
onMounted(() => {
  if (!featuredGame.theme || !featuredSection.value) return
  observer = new IntersectionObserver(([entry]) => (spotlit.value = entry.isIntersecting), {
    rootMargin: '-50% 0px -50% 0px', // una línea en el centro vertical de la pantalla
  })
  observer.observe(featuredSection.value)
})
onBeforeUnmount(() => observer?.disconnect())

// Indicador de la portada: baja hasta la siguiente sección, dejando sitio para la cabecera fija.
// Con "reducir movimiento" activado, el salto es inmediato.
function scrollToNext() {
  const target = featuredSection.value
  if (!target) return
  const headerH =
    parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 0
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({
    top: target.getBoundingClientRect().top + window.scrollY - headerH,
    behavior: reduce ? 'auto' : 'smooth',
  })
}
</script>

<template>
  <section class="hero panel dimmable" :class="{ 'is-dimmed': spotlit }">
    <div class="container hero__inner">
      <div>
        <p class="eyebrow">{{ t('home.eyebrow') }}</p>
        <h1>{{ t('home.title') }}</h1>
        <p class="lead">{{ t('home.lead') }}</p>
        <div class="hero__actions">
          <RouterLink :to="localePath('/juegos')" class="btn">{{ t('home.ctaGames') }}</RouterLink>
          <RouterLink :to="localePath('/software')" class="btn btn--ghost">{{
            t('home.ctaSoftware')
          }}</RouterLink>
        </div>
      </div>

      <!-- El juego principal, grande y solo: el estudio se presenta con su trabajo -->
      <RouterLink :to="localePath(`/juegos/${featured.slug}`)" class="hero__art">
        <picture>
          <source :srcset="heroGameStill" media="(prefers-reduced-motion: reduce)" />
          <img :src="heroGame" :alt="featured.title" width="1234" height="1080" />
        </picture>
        <span class="hero__caption">
          <span class="hero__caption-title">{{ featured.title }}</span>
          <span class="badge">{{ featured.status }}</span>
        </span>
      </RouterLink>
    </div>

    <button
      type="button"
      class="scroll-hint"
      :aria-label="t('home.scrollHint')"
      @click="scrollToNext"
    >
      <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
        <path
          d="M6 9l6 6 6-6"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>
  </section>

  <!-- Tono normal del inicio; al quedar en el centro de la pantalla adopta el tema del juego -->
  <section
    ref="featuredSection"
    class="section spotlight"
    :class="spotlit && featured.theme && `theme-${featured.theme}`"
  >
    <div class="container featured">
      <div class="featured__media">
        <img
          :src="featuredShot.src"
          :alt="featuredShot.alt"
          :width="featuredShot.width"
          :height="featuredShot.height"
        />
      </div>
      <div>
        <p class="eyebrow">{{ t('home.featuredEyebrow') }}</p>
        <h2>
          {{ featured.title }}
          <span v-if="featured.localTitle" class="title-local">{{ featured.localTitle }}</span>
        </h2>
        <div class="meta">
          <span class="badge">{{ featured.status }}</span>
          <span v-if="featured.release" class="meta__release">
            {{ t('common.release') }}: {{ featured.release }}
          </span>
        </div>
        <p class="featured__summary">{{ featured.summary }}</p>
        <RouterLink :to="localePath(`/juegos/${featured.slug}`)" class="btn btn--ghost">
          {{ t('home.viewSheet', { title: featured.title }) }}
        </RouterLink>
      </div>
    </div>
  </section>

  <section class="section dimmable" :class="{ 'is-dimmed': spotlit }">
    <div class="container">
      <ToolFeature :tool="featuredTool">
        <template #eyebrow>
          <p class="eyebrow">{{ t('software.title') }}</p>
        </template>
        <template #actions>
          <RouterLink :to="localePath('/software')" class="btn btn--ghost">{{
            t('home.ctaSoftware')
          }}</RouterLink>
        </template>
      </ToolFeature>
    </div>
  </section>

  <section
    v-if="latestPosts.length"
    class="section dimmable"
    :class="{ 'is-dimmed': spotlit }"
  >
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow">{{ t('home.updatesEyebrow') }}</p>
          <h2>{{ t('home.updatesTitle') }}</h2>
        </div>
        <RouterLink :to="localePath('/devlog')" class="link-more"
          >{{ t('home.viewAll') }} <span class="arrow" aria-hidden="true">→</span></RouterLink
        >
      </div>
      <div class="grid">
        <PostCard v-for="post in latestPosts" :key="post.slug" :post="post" />
      </div>
    </div>
  </section>

  <section
    v-if="otherGames.length"
    class="section dimmable"
    :class="{ 'is-dimmed': spotlit }"
  >
    <div class="container">
      <p class="eyebrow">{{ t('home.catalogEyebrow') }}</p>
      <h2>{{ t('home.otherTitle') }}</h2>
      <div class="grid">
        <GameCard
          v-for="game in otherGames"
          :key="game.slug"
          :game="game"
          :wide="otherGames.length === 1"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
/* La portada ocupa la primera pantalla (sin contar la cabecera), con el contenido
   centrado en vertical. El resto de secciones tienen la altura de su contenido. */
.panel {
  min-height: calc(100vh - var(--header-h));
  min-height: calc(100dvh - var(--header-h));
  display: flex;
  flex-direction: column;
  justify-content: center;
}

/* Indicador para bajar: discreto, centrado al pie de la portada, con un rebote suave */
.scroll-hint {
  position: absolute;
  bottom: clamp(16px, 4vh, 40px);
  left: 50%;
  translate: -50% 0;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border: 1px solid var(--border-strong);
  border-radius: 999px;
  background: transparent;
  color: var(--text);
  cursor: pointer;
  opacity: 0.85;
  animation: scroll-hint-bounce 2.2s ease-in-out infinite;
  transition:
    background-color var(--dur) var(--ease-out),
    opacity var(--dur) var(--ease-out);
}
.scroll-hint:hover {
  background: var(--surface);
  opacity: 1;
}
@keyframes scroll-hint-bounce {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(6px);
  }
}

.hero {
  padding-block: clamp(36px, 9vw, 112px) clamp(36px, 6vw, 72px);
}
.hero h1 {
  max-width: 18ch;
  font-size: var(--fs-display);
}
.hero .lead {
  margin: 0;
}
.hero__inner {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: clamp(32px, 6vw, 88px);
  align-items: center;
}
/* La imagen del juego, enmarcada como una pantalla, con su nombre y estado al pie */
.hero__art {
  display: block;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  color: var(--text);
  text-decoration: none;
  transition:
    transform var(--dur) var(--ease-out),
    border-color var(--dur) var(--ease-out);
}
.hero__art:hover {
  transform: translateY(-4px);
  border-color: var(--border-strong);
}
.hero__art img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  background: var(--media-bg);
}
.hero__caption {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.85rem 1.1rem;
}
.hero__caption-title {
  font-family: var(--font-display);
  font-size: var(--fs-h3);
}
.hero__actions {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-top: 2rem;
}

/* En pantallas altas, la última sección llega hasta el footer (sin franja del fondo general) */
.section:last-child {
  flex-grow: 1;
}

.featured {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: clamp(24px, 5vw, 56px);
  align-items: center;
}
.featured__media img {
  width: 100%;
  border-radius: var(--radius);
  border: 1px solid var(--border);
  background: #000;
}
.featured h2 {
  font-size: var(--fs-h1);
  margin-bottom: 0.75rem;
}
.meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
}
.meta__release {
  font-size: var(--fs-small);
  color: var(--text);
}
.featured__summary {
  font-size: var(--fs-lead);
  color: var(--text);
  margin: 1.25rem 0 1.75rem;
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: end;
  flex-wrap: wrap;
  gap: 0.25rem 1rem;
}
.link-more {
  font-weight: 600;
  text-decoration: none;
  padding: 0.6rem 0;
  white-space: nowrap;
}
.link-more:hover {
  text-decoration: underline;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.25rem;
  margin-top: 1.5rem;
}

@media (max-width: 820px) {
  .hero__inner {
    grid-template-columns: 1fr;
  }
  .hero__art {
    max-width: 480px;
  }
  /* La portada ya sigue más abajo de la pantalla: el indicador sobra */
  .scroll-hint {
    display: none;
  }
  .featured {
    grid-template-columns: 1fr;
  }
}
</style>

<script setup>
import { localePath } from '@/i18n'

// `game` debe venir ya traducido con localizeGame() (src/data/games.js)
defineProps({
  game: { type: Object, required: true },
  // Nivel del título según la página, para no saltar niveles (h1 → h3)
  headingLevel: { type: Number, default: 3 },
  // Horizontal (imagen al lado del texto): para cuando el juego va solo en su fila
  wide: { type: Boolean, default: false },
})
</script>

<template>
  <RouterLink
    :to="localePath(`/juegos/${game.slug}`)"
    class="game-card"
    :class="[game.theme && `theme-${game.theme}`, { 'game-card--wide': wide }]"
  >
    <div class="game-card__media">
      <picture>
        <source
          v-if="game.coverClip"
          :srcset="game.coverClip.still"
          media="(prefers-reduced-motion: reduce)"
        />
        <img
          :src="game.coverClip?.src ?? game.cover"
          :alt="game.title"
          loading="lazy"
          width="1920"
          height="1080"
        />
      </picture>
    </div>
    <div class="game-card__body">
      <span class="badge">{{ game.status }}</span>
      <component :is="`h${headingLevel}`" class="game-card__title">
        {{ game.title }}
        <span v-if="game.localTitle" class="title-local">{{ game.localTitle }}</span>
      </component>
      <p>{{ game.summary }}</p>
    </div>
  </RouterLink>
</template>

<style scoped>
.game-card {
  display: flex;
  flex-direction: column;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  transition:
    transform var(--dur) var(--ease-out),
    border-color var(--dur) var(--ease-out);
}
.game-card:hover {
  transform: translateY(-4px);
  border-color: var(--border-strong); /* con tema propio, se ilumina con su color */
}

.game-card__media {
  aspect-ratio: 16 / 9;
  background: #000;
}
.game-card__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.game-card__body {
  padding: 1.25rem 1.4rem 1.5rem;
}
.game-card__title {
  font-size: var(--fs-h3);
  margin: 0.6rem 0 0.4rem;
}
.game-card__body p {
  margin: 0;
  color: var(--text-muted);
}
.game-card--wide {
  grid-column: 1 / -1; /* ocupa toda la fila de la cuadrícula */
}
.game-card--wide .game-card__body {
  align-self: center;
}
@media (min-width: 720px) {
  .game-card--wide {
    display: grid;
    grid-template-columns: 1.2fr 1fr;
  }
  .game-card--wide .game-card__body {
    padding: clamp(1.5rem, 3vw, 2.5rem);
  }
  .game-card--wide .game-card__title {
    font-size: var(--fs-h2);
  }
}
</style>

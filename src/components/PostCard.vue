<script setup>
import { computed } from 'vue'
import { getGame } from '@/data/games'
import { getTool } from '@/data/tools'
import { t, localePath } from '@/i18n'

const props = defineProps({
  post: { type: Object, required: true },
  // Nivel del título según la página, para no saltar niveles (h1 → h3)
  headingLevel: { type: Number, default: 3 },
  // Colores y etiqueta del juego o la herramienta (sobra en la ficha del propio juego)
  showProject: { type: Boolean, default: true },
  // La entrada más reciente de la lista: ocupa toda la fila, con el título más grande
  featured: { type: Boolean, default: false },
})

const project = computed(() =>
  props.showProject ? (getGame(props.post.game) ?? getTool(props.post.tool)) : null,
)
</script>

<template>
  <RouterLink
    :to="localePath(`/devlog/${post.slug}`)"
    class="post-card"
    :class="[project && `post-${project.slug}`, { 'post-card--featured': featured }]"
  >
    <time v-if="post.date" :datetime="post.date.toISOString().slice(0, 10)">
      {{ post.dateLabel }}
    </time>
    <component :is="`h${headingLevel}`" class="post-card__title">{{ post.title }}</component>
    <p v-if="post.summary">{{ post.summary }}</p>
    <span class="post-card__foot">
      <span class="post-card__more" aria-hidden="true"
        >{{ t('common.readMore') }} <span class="arrow">→</span></span
      >
      <span v-if="project" class="badge">{{ project.title }}</span>
    </span>
  </RouterLink>
</template>

<style scoped>
.post-card {
  display: flex;
  flex-direction: column;
  padding: 1.5rem 1.6rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  text-decoration: none;
  color: var(--text);
  transition:
    border-color var(--dur) var(--ease-out),
    transform var(--dur) var(--ease-out);
}
.post-card:hover {
  border-color: var(--border-strong);
  transform: translateY(-2px);
}

time {
  font-size: var(--fs-small);
  color: var(--text);
  font-weight: 600;
}
.post-card__title {
  font-size: var(--fs-h3);
  margin: 0.4rem 0;
}
p {
  margin: 0 0 0.75rem;
  color: var(--text-muted);
}
.post-card__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-top: auto;
}
.post-card__more {
  font-weight: 600;
  color: var(--heading);
}
.post-card--featured {
  grid-column: 1 / -1;
  padding: clamp(1.5rem, 3vw, 2.25rem);
}
.post-card--featured .post-card__title {
  font-size: var(--fs-h2);
  max-width: 28ch;
}
.post-card--featured p {
  font-size: var(--fs-lead);
  max-width: 60ch;
}
</style>

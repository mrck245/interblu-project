<script setup>
import { t, localePath } from '@/i18n'

// `tool` debe venir ya traducida con localizeTool() (src/data/tools.js)
defineProps({
  tool: { type: Object, required: true },
  // En el inicio se omiten las características: están en la página de software
  showFeatures: { type: Boolean, default: false },
})
</script>

<template>
  <article class="tool">
    <div>
      <slot name="eyebrow" />
      <h2>
        {{ tool.title }}
        <span v-if="tool.localTitle" class="title-local">{{ tool.localTitle }}</span>
      </h2>
      <span class="badge">{{ tool.status }}</span>
      <p class="tool__summary">{{ tool.summary }}</p>
      <ul v-if="showFeatures" class="tool__features">
        <li v-for="f in tool.features" :key="f">{{ f }}</li>
      </ul>
      <div class="tool__actions">
        <a v-if="tool.url" :href="tool.url" target="_blank" rel="noopener" class="btn">{{
          t('software.open', { title: tool.title })
        }}</a>
        <RouterLink v-else-if="tool.devlog" :to="localePath(`/devlog/${tool.devlog}`)" class="btn">{{
          t('software.followDevlog')
        }}</RouterLink>
        <slot name="actions" />
      </div>
    </div>
    <div class="tool__media">
      <picture>
        <source :srcset="tool.coverStill" media="(prefers-reduced-motion: reduce)" />
        <img :src="tool.cover" :alt="tool.coverAlt" loading="lazy" width="1920" height="1080" />
      </picture>
      <picture v-if="showFeatures && tool.demo">
        <source :srcset="tool.demoStill" media="(prefers-reduced-motion: reduce)" />
        <img :src="tool.demo" :alt="tool.demoAlt" loading="lazy" width="960" height="540" />
      </picture>
    </div>
  </article>
</template>

<style scoped>
.tool {
  display: grid;
  grid-template-columns: 1fr 1.3fr;
  gap: clamp(24px, 5vw, 56px);
  align-items: center;
}
.tool h2 {
  font-size: var(--fs-h1);
  margin-bottom: 0.75rem;
}
.tool__summary {
  font-size: var(--fs-lead);
  margin: 1.25rem 0 0;
}
.tool__features {
  margin: 1.25rem 0 0;
  padding-inline-start: 1.2rem;
}
.tool__features li {
  margin: 0.3rem 0;
}
.tool__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.75rem;
}
.tool__media {
  display: grid;
  gap: 1rem;
}
.tool__media img {
  width: 100%;
  border-radius: var(--radius);
  border: 1px solid var(--border);
  background: var(--media-bg);
}

@media (max-width: 820px) {
  .tool {
    grid-template-columns: 1fr;
  }
  .tool__media {
    order: -1;
  }
}
</style>

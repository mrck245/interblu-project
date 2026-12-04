<script setup>
import { computed } from 'vue'
import ToolFeature from '@/components/ToolFeature.vue'
import { tools, localizeTool } from '@/data/tools'
import { t } from '@/i18n'

const localized = computed(() => tools.map(localizeTool))
</script>

<template>
  <div class="tone-software tono-pagina">
    <div class="container">
      <header class="page-header">
        <p class="eyebrow">{{ t('software.eyebrow') }}</p>
        <h1>{{ t('software.title') }}</h1>
        <p class="lead">{{ t('software.lead') }}</p>
      </header>

      <div class="list">
        <ToolFeature v-for="tool in localized" :key="tool.slug" :tool="tool" show-features />
      </div>
    </div>
  </div>
</template>

<style scoped>
.tono-pagina {
  flex: 1;
}
.list {
  display: grid;
  gap: clamp(48px, 8vw, 96px);
  padding-block: clamp(24px, 4vw, 40px) 96px;
  border-top: 1px solid var(--border);
}
</style>

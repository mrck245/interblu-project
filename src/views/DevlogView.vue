<script setup>
import PostCard from '@/components/PostCard.vue'
import { posts } from '@/lib/devlog'
import { t } from '@/i18n'
</script>

<template>
  <div class="container">
    <header class="page-header">
      <p class="eyebrow">{{ t('devlog.eyebrow') }}</p>
      <h1>{{ t('devlog.title') }}</h1>
      <p class="lead">{{ t('devlog.lead') }}</p>
    </header>

    <div class="list">
      <PostCard
        v-for="(post, i) in posts"
        :key="post.slug"
        :post="post"
        :heading-level="2"
        :featured="i === 0"
      />
      <p v-if="!posts.length">{{ t('devlog.empty') }}</p>
    </div>
  </div>
</template>

<style scoped>
.list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.25rem;
  padding-bottom: 96px;
}
</style>

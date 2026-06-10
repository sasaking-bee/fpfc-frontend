<template>
  <section id="faq" class="content-section faq-section">
    <header class="section-heading">
      <span class="section-heading__number num-font">03</span>
      <div>
        <p class="section-kicker en-font">FAQ</p>
        <h2 class="section-heading__title en-font">FAQ</h2>
      </div>
    </header>

    <v-expansion-panels class="faq-list" variant="accordion">
      <v-expansion-panel
        v-for="(item, index) in faqs"
        :key="index"
        class="faq-item"
        elevation="0"
      >
        <v-expansion-panel-title
          class="faq-question"
          expand-icon="mdi-plus"
          collapse-icon="mdi-minus"
        >
          <span class="faq-mark en-font">Q.</span>
          <span>{{ item.q }}</span>
        </v-expansion-panel-title>
        <v-expansion-panel-text class="faq-answer">
          <div class="faq-answer__inner">
            <span class="faq-mark faq-mark--answer en-font">A.</span>
            <p>{{ item.a }}</p>
          </div>
        </v-expansion-panel-text>
      </v-expansion-panel>
    </v-expansion-panels>
  </section>
</template>

<script setup lang="ts">
import type { FaqItem } from '~/composables/useFestivalData'

defineProps<{
  faqs: FaqItem[]
}>()
</script>

<style scoped lang="scss">
.content-section {
  padding-top: 80px;
  scroll-margin-top: 80px;
}

.faq-list {
  border-top: 1px solid var(--color-border-default);
}

.faq-item {
  color: var(--color-text-primary);
  background: transparent !important;
  border-bottom: 1px solid var(--color-border-default);
}

.faq-question {
  min-height: 72px;
  padding: 20px 0;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.7;
}

.faq-mark {
  flex: 0 0 36px;
  color: var(--color-text-primary);
  font-size: 18px;
  font-weight: 700;
}

.faq-mark--answer {
  color: var(--color-text-secondary);
}

.faq-answer__inner {
  display: flex;
  padding: 0 0 24px;
}

.faq-answer__inner p {
  margin: 0;
  color: var(--color-text-secondary);
  font-size: 15px;
  line-height: 1.9;
  white-space: pre-wrap;
}

:deep(.v-expansion-panel-text__wrapper) {
  padding: 0;
}
</style>

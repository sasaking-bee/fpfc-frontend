<template>
  <section class="hero-section">
    <div class="media-container hero-grid">
      <div class="hero-copy">
        <p class="hero-status en-font">LIVE INFO</p>
        <h1 class="hero-title en-font">#FPFC2026</h1>
        <p class="hero-name en-font">{{ title }}</p>

        <dl class="hero-meta">
          <div>
            <dt class="en-font">DATE</dt>
            <dd class="num-font">{{ date }} {{ dayOfWeek }}</dd>
          </div>
          <div>
            <dt class="en-font">VENUE</dt>
            <dd class="en-font">{{ location }}</dd>
          </div>
        </dl>

        <v-btn
          color="primary"
          size="large"
          class="hero-action"
          append-icon="mdi-arrow-right"
          @click="handleScroll('#ticket')"
        >
          GET TICKET
        </v-btn>
      </div>

      <div class="hero-visual">
        <v-img
          src="/img/top/fpfc-hero2.jpeg"
          alt="FUCKIN' PUNK FAN CLUB 2026"
          aspect-ratio="0.552734375"
          cover
          class="hero-image"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useGoTo } from 'vuetify'

const props = defineProps<{
  title: string
  date: string
  location: string
}>()

const { getDayOfWeek } = useDateFormat()
const goTo = useGoTo()
const dayOfWeek = computed(() => getDayOfWeek(props.date))
const handleScroll = (target: string) => goTo(target, { duration: 500, offset: -64 })
</script>

<style scoped lang="scss">
.hero-section {
  border-bottom: 1px solid var(--color-border-default);
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(280px, 0.9fr);
  gap: clamp(48px, 8vw, 96px);
  align-items: center;
  min-height: min(720px, calc(100vh - var(--header-height)));
  padding-block: clamp(72px, 10vw, 120px);
}

.hero-copy {
  max-width: 560px;
}

.hero-status {
  display: inline-block;
  margin: 0 0 24px;
  padding-bottom: 6px;
  border-bottom: 3px solid var(--color-brand);
  color: var(--color-text-secondary);
  font-size: 12px;
  font-weight: 700;
}

.hero-title {
  margin: 0;
  font-size: clamp(48px, 8vw, 80px);
  font-weight: 700;
  line-height: 1.08;
}

.hero-name {
  margin: 16px 0 40px;
  color: var(--color-text-secondary);
  font-size: 16px;
  font-weight: 600;
}

.hero-meta {
  display: grid;
  gap: 0;
  margin: 0 0 40px;
  border-block: 1px solid var(--color-border-default);
}

.hero-meta > div {
  display: grid;
  grid-template-columns: 72px 1fr;
  gap: 16px;
  padding: 16px 0;
}

.hero-meta > div + div {
  border-top: 1px solid var(--color-border-default);
}

.hero-meta dt {
  color: var(--color-text-secondary);
  font-size: 12px;
  font-weight: 600;
}

.hero-meta dd {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
}

.hero-action {
  min-width: 200px;
}

.hero-visual {
  display: grid;
  place-items: center;
  padding: clamp(12px, 2vw, 20px);
  background: var(--color-bg-secondary);
  border-radius: var(--radius-card);
  overflow: hidden;
}

.hero-image {
  width: min(100%, 360px);
  border-radius: calc(var(--radius-card) - 4px);
}

@media (max-width: 768px) {
  .hero-grid {
    grid-template-columns: 1fr;
    min-height: auto;
    padding-block: 56px 72px;
  }

  .hero-visual {
    grid-row: 1;
    width: min(100%, 360px);
    margin-inline: auto;
    padding: 12px;
  }

  .hero-image {
    width: min(100%, 320px);
  }

  .hero-action {
    width: 100%;
  }
}
</style>

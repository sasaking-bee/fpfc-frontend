<template>
  <section id="artist" class="artists-page page-section">
    <div class="media-container">
      <header class="artists-header">
        <p class="section-kicker en-font">ARTISTS</p>
        <h1 class="artists-title en-font">ARTIST</h1>
      </header>

      <div class="artists-grid">
        <a
          v-for="(artist, index) in artists"
          :key="artist.id"
          :href="artist.link"
          target="_blank"
          rel="noopener noreferrer"
          class="artist-item"
        >
          <div class="artist-image-wrap">
            <v-img
              :src="artist.image"
              :alt="artist.name"
              aspect-ratio="1"
              cover
              class="artist-image"
            />
          </div>
          <div class="artist-meta">
            <span class="artist-index num-font">{{ String(index + 1).padStart(2, '0') }}</span>
            <h2 class="artist-name en-font">{{ artist.name }}</h2>
            <v-icon icon="mdi-arrow-top-right" size="18" class="artist-link-icon" />
          </div>
        </a>
      </div>

      <p class="artists-count en-font">...17 bands!!!!</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Artist } from '~/composables/useFestivalData'

defineProps<{
  artists: Artist[]
}>()
</script>

<style scoped lang="scss">
.artists-header {
  display: flex;
  align-items: end;
  justify-content: space-between;
  margin-bottom: 48px;
  padding-bottom: 28px;
  border-bottom: 1px solid var(--color-border-default);
}

.artists-header .section-kicker {
  margin-bottom: 8px;
}

.artists-title {
  margin: 0;
  font-size: clamp(40px, 7vw, 64px);
  font-weight: 700;
  line-height: 1;
}

.artists-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 48px 24px;
}

.artist-item {
  display: block;
  min-width: 0;
  color: var(--color-text-primary);
  text-decoration: none;
}

.artist-image-wrap {
  overflow: hidden;
  background: var(--color-bg-secondary);
  border-radius: var(--radius-card);
}

.artist-image {
  transition: transform 220ms ease;
}

.artist-item:hover .artist-image {
  transform: scale(1.025);
}

.artist-meta {
  display: grid;
  grid-template-columns: 28px minmax(0, 1fr) 20px;
  gap: 8px;
  align-items: start;
  padding-top: 16px;
}

.artist-index {
  padding-top: 4px;
  color: var(--color-text-secondary);
  font-size: 10px;
}

.artist-name {
  margin: 0;
  font-size: 17px;
  font-weight: 600;
  line-height: 1.5;
}

.artist-link-icon {
  margin-top: 3px;
  color: var(--color-text-clickable);
}

.artists-count {
  margin: 72px 0 0;
  color: var(--color-text-secondary);
  font-size: 16px;
  font-weight: 600;
  text-align: right;
}

@media (max-width: 768px) {
  .artists-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 40px 16px;
  }
}

@media (max-width: 480px) {
  .artists-grid {
    grid-template-columns: 1fr;
  }

  .artist-item {
    display: grid;
    grid-template-columns: 112px minmax(0, 1fr);
    gap: 16px;
    align-items: center;
    padding-bottom: 20px;
    border-bottom: 1px solid var(--color-border-default);
  }

  .artist-meta {
    padding-top: 0;
  }
}
</style>

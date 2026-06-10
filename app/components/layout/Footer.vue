<template>
  <v-footer class="site-footer">
    <div class="site-footer__inner">
      <div class="site-footer__brand en-font">FUCKIN' PUNK FAN CLUB</div>

      <div class="site-footer__socials">
        <v-btn
          v-for="sns in socialLinks"
          :key="sns.name"
          :href="sns.url"
          target="_blank"
          rel="noopener noreferrer"
          variant="outlined"
          icon
          :aria-label="sns.name"
          class="social-button"
        >
          <svg v-if="sns.isSvg" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="currentColor" :d="sns.svgPath" />
          </svg>
          <v-icon v-else :icon="sns.icon" size="22" />
        </v-btn>
      </div>

      <p class="site-footer__copy en-font">
        &copy; {{ new Date().getFullYear() }} FUCKIN' PUNK FAN CLUB.
      </p>
    </div>
  </v-footer>
</template>

<script setup lang="ts">
const { socialLinks } = useSiteConfig()
</script>

<style scoped lang="scss">
.site-footer {
  padding: 64px var(--space-page);
  color: var(--color-text-primary);
  background: var(--color-bg-secondary) !important;
  border-top: 1px solid var(--color-border-default);
}

.site-footer__inner {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 32px;
  align-items: center;
  width: min(100%, var(--width-main));
  margin-inline: auto;
}

.site-footer__brand {
  font-size: 16px;
  font-weight: 700;
}

.site-footer__socials {
  display: flex;
  gap: 8px;
}

.social-button {
  color: var(--color-text-primary);
  border-color: var(--color-border-default);
}

.site-footer__copy {
  grid-column: 1 / -1;
  margin: 0;
  color: var(--color-text-secondary);
  font-size: 12px;
}

@media (max-width: 480px) {
  .site-footer__inner {
    grid-template-columns: 1fr;
  }
}
</style>

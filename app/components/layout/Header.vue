<template>
  <v-app-bar class="site-header" :height="headerHeight">
    <div class="header-inner">
      <NuxtLink to="/" class="header-brand">
        <v-img
          src="/img/top/fpfc-logo.png"
          alt="FUCKIN' PUNK FAN CLUB"
          width="44"
          height="44"
          class="header-logo"
        />
        <span class="header-brand__text en-font">FUCKIN' PUNK FAN CLUB</span>
      </NuxtLink>

      <nav class="header-nav d-none d-md-flex" aria-label="メインナビゲーション">
        <button
          v-for="item in menuItems"
          :key="item.title"
          class="header-nav__item en-font"
          type="button"
          @click="handleNavigation(item.target)"
        >
          {{ item.title }}
        </button>
      </nav>

      <v-btn
        class="d-md-none header-menu"
        icon="mdi-menu"
        variant="text"
        :height="44"
        :width="44"
        aria-label="メニューを開く"
        @click="toggleDrawer"
      />
    </div>
  </v-app-bar>
</template>

<script setup lang="ts">
import { useDisplay, useGoTo } from 'vuetify'

const { menuItems } = useSiteConfig()
const { toggleDrawer } = useUiState()
const { mdAndUp } = useDisplay()
const goTo = useGoTo()
const router = useRouter()
const route = useRoute()

const headerHeight = computed(() => mdAndUp.value ? 64 : 48)

const handleNavigation = async (target: string) => {
  if (target.startsWith('/')) {
    await router.push(target)
    return
  }

  if (route.path !== '/') {
    await router.push('/')
    await nextTick()
    window.setTimeout(() => {
      goTo(target, { duration: 500, offset: -64 })
    }, 100)
    return
  }

  goTo(target, { duration: 500, offset: -64 })
}
</script>

<style scoped lang="scss">
.site-header {
  color: var(--color-text-primary);
  background: color-mix(in srgb, var(--color-bg-primary) 92%, transparent) !important;
  border-bottom: 1px solid var(--color-border-default) !important;
  backdrop-filter: blur(12px);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: min(100% - 32px, var(--width-main));
  height: 100%;
  margin-inline: auto;
}

.header-brand {
  display: inline-flex;
  gap: 12px;
  align-items: center;
  min-height: 44px;
  color: var(--color-text-primary);
  text-decoration: none;
}

.header-logo {
  flex: 0 0 auto;
}

.header-brand__text {
  font-size: 13px;
  font-weight: 700;
  line-height: 1;
}

.header-nav {
  align-items: stretch;
  height: 100%;
}

.header-nav__item {
  min-width: 44px;
  padding: 0 14px;
  color: var(--color-text-secondary);
  background: transparent;
  border: 0;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.header-nav__item:hover {
  color: var(--color-text-primary);
  background: var(--color-surface-hover);
}

.header-menu {
  color: var(--color-text-primary);
}

:global(.theme-dark) .header-logo {
  filter: brightness(0) invert(1);
}

@media (max-width: 480px) {
  .header-inner {
    width: calc(100% - 16px);
  }

  .header-brand__text {
    display: none;
  }
}
</style>

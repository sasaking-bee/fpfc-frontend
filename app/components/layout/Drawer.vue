<template>
  <v-navigation-drawer
    v-model="isDrawerOpen"
    location="right"
    temporary
    width="320"
    class="site-drawer"
  >
    <div class="drawer-header">
      <span class="en-font font-weight-bold">FUCKIN' PUNK FAN CLUB</span>
      <v-btn
        icon="mdi-close"
        variant="text"
        aria-label="メニューを閉じる"
        @click="closeDrawer"
      />
    </div>

    <v-list class="drawer-list" nav>
      <v-list-item
        v-for="(item, index) in menuItems"
        :key="item.title"
        class="drawer-item"
        min-height="56"
        @click="handleItemClick(item.target)"
      >
        <template #prepend>
          <span class="drawer-index num-font">{{ String(index + 1).padStart(2, '0') }}</span>
        </template>
        <v-list-item-title class="en-font font-weight-bold">
          {{ item.title }}
        </v-list-item-title>
      </v-list-item>
    </v-list>
  </v-navigation-drawer>
</template>

<script setup lang="ts">
import { useGoTo } from 'vuetify'

const { menuItems } = useSiteConfig()
const { isDrawerOpen, closeDrawer } = useUiState()
const goTo = useGoTo()
const router = useRouter()
const route = useRoute()

const handleItemClick = async (target: string) => {
  closeDrawer()

  if (target.startsWith('/')) {
    await router.push(target)
    return
  }

  if (route.path !== '/') {
    await router.push('/')
    await nextTick()
  }

  window.setTimeout(() => {
    goTo(target, { duration: 500, offset: -48 })
  }, 100)
}
</script>

<style scoped lang="scss">
.site-drawer {
  color: var(--color-text-primary);
  border-left: 1px solid var(--color-border-default);
}

.drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 64px;
  padding: 8px 12px 8px 20px;
  border-bottom: 1px solid var(--color-border-default);
  font-size: 13px;
}

.drawer-list {
  padding: 12px;
}

.drawer-item {
  border-bottom: 1px solid var(--color-border-default);
  border-radius: 0 !important;
}

.drawer-index {
  width: 36px;
  color: var(--color-text-secondary);
  font-size: 11px;
}
</style>

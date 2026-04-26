<template>
  <v-navigation-drawer v-model="isDrawerOpen" location="right" temporary color="background-dark">
    <v-list class="py-10 text-center">
      <v-list-item 
        v-for="item in menuItems" 
        :key="item.title" 
        @click="handleItemClick(item.target)"
      >
        <v-list-item-title class="text-white text-h5 font-weight-bold en-font py-2">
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

  if (target.startsWith('#')) {
    if (route.path !== '/') {
      await router.push('/')
      setTimeout(() => {
        goTo(target, { duration: 1000, offset: -80, easing: 'easeInOutCubic' })
      }, 300)
    } else {
      setTimeout(() => {
        goTo(target, { duration: 1000, offset: -80, easing: 'easeInOutCubic' })
      }, 300) 
    }
  }
}
</script>
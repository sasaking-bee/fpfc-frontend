<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
import { useTheme } from 'vuetify'

const theme = useTheme()

let mediaQuery: MediaQueryList | undefined

const applyTheme = (isDark: boolean) => {
  theme.global.name.value = isDark ? 'FPFCDark' : 'FPFCLight'
  document.documentElement.classList.toggle('theme-dark', isDark)
}

const handleThemeChange = (event: MediaQueryListEvent) => applyTheme(event.matches)

onMounted(() => {
  mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
  applyTheme(mediaQuery.matches)
  mediaQuery.addEventListener('change', handleThemeChange)
})

onBeforeUnmount(() => {
  mediaQuery?.removeEventListener('change', handleThemeChange)
})
</script>

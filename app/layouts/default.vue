<template>
  <v-app class="site-shell">
    <LayoutLoading />
    <LayoutHeader />
    <LayoutDrawer />

    <v-main class="site-main">
      <slot />
    </v-main>
    <LayoutFooter />
  </v-app>
</template>

<script setup lang="ts">
</script>

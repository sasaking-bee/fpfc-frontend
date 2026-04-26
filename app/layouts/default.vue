<template>
  <v-app>
    <LayoutLoading />
    <LayoutHeader />
    <LayoutDrawer />

    <v-main class="bg-surface">
      <slot />
    </v-main>
    <LayoutFooter />
  </v-app>
</template>

<script setup lang="ts">
</script>
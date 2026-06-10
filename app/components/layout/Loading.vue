<template>
  <div class="loading-screen" :class="{ 'is-loaded': isLoaded }" aria-hidden="true">
    <div class="loading-screen__inner">
      <p class="loading-screen__title en-font">FUCKIN' PUNK FAN CLUB</p>
      <div class="loading-screen__track">
        <div class="loading-screen__bar" :style="{ width: `${progress}%` }" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const isLoaded = ref(false)
const progress = ref(0)
let intervalId: ReturnType<typeof setInterval> | undefined

onMounted(() => {
  intervalId = setInterval(() => {
    progress.value = Math.min(progress.value + 8, 100)
    if (progress.value === 100) {
      clearInterval(intervalId)
      window.setTimeout(() => {
        isLoaded.value = true
      }, 80)
    }
  }, 24)
})

onBeforeUnmount(() => {
  if (intervalId) clearInterval(intervalId)
})
</script>

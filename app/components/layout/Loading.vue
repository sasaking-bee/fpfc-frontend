<template>
  <div class="loading-screen" :class="{ 'is-loaded': isLoaded }">
    <div class="content-wrapper">
      
      <div class="glitch-wrapper mb-4">
        <h1 class="glitch-text en-font" data-text="FUCKIN' PUNK">
          FUCKIN' PUNK
        </h1>
      </div>

      <div class="progress-container">
        <div class="progress-bar" :style="{ width: `${progress}%` }"></div>
      </div>

      <div class="status-row d-flex justify-space-between align-end mt-2">
        <span class="text-caption en-font text-grey">SYSTEM_BOOT_SEQUENCE...</span>
        <span class="text-h2 font-weight-black en-font lh-1">{{ progress }}%</span>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
const isLoaded = ref(false)
const progress = ref(0)

onMounted(() => {
  // 1. カウンターのアニメーション (0% -> 100%)
  const interval = setInterval(() => {
    // ランダムに数値を増やして機械的な動きを出す
    progress.value += Math.floor(Math.random() * 5) + 1
    
    if (progress.value >= 100) {
      progress.value = 100
      clearInterval(interval)
      
      // 2. 100%になったら少し待って幕を上げる
      setTimeout(() => {
        isLoaded.value = true
      }, 200)
    }
  }, 30) // スピード調整
})
</script>


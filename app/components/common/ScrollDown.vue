<template>
  <div class="scroll-down">
    <span class="text-caption en-font text-white mb-2">SCROLL</span>
    <div class="line"></div>
  </div>
</template>

<style scoped lang="scss">
.scroll-down {
  position: absolute;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  opacity: 0.7;
  z-index: 10;
  
  .line {
    width: 1px;
    height: 60px;
    background-color: white;
    /* main.scssに定義した keyframes scrollLine を利用 */
    animation: scrollLine 2s infinite; 
  }
}
</style>
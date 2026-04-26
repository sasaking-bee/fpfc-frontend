<template>
  <section id="faq" class="faq-section position-relative overflow-hidden py-10 py-md-16">
    
    <div class="bg-noise"></div>
    
    <div class="bg-huge-text en-font">
      FAQ
    </div>

    <v-container class="position-relative z-10">
      <div class="d-flex align-center mb-12 justify-center">
        <h3 class="section-title text-h3 text-md-h2 font-weight-black text-white en-font">
          FAQ
        </h3>
      </div>

      <div class="faq-container mx-auto" style="max-width: 900px;">
        <v-expansion-panels variant="popout" class="cyber-panels">
          
          <v-expansion-panel
            v-for="(item, index) in faqs"
            :key="index"
            class="mb-6 cyber-panel rounded-0"
            elevation="0"
          >
            <v-expansion-panel-title
              class="cyber-panel-title text-body-1 py-6"
              expand-icon="mdi-plus-box-outline"
              collapse-icon="mdi-minus-box-outline"
            >
              <div class="d-flex align-start">
                <span class="q-mark en-font mr-6 lh-1">Q.</span>
                <span class="font-weight-bold text-white pt-1" style="line-height: 1.6;">
                  {{ item.q }}
                </span>
              </div>
            </v-expansion-panel-title>

            <v-expansion-panel-text class="cyber-panel-text text-body-2 pb-8">
              <div class="d-flex align-start">
                 <span class="a-mark en-font mr-6 lh-1">A.</span>
                <div class="text-grey-lighten-3 pt-1" style="line-height: 1.8; white-space: pre-wrap;">{{ item.a }}</div>
              </div>
            </v-expansion-panel-text>

          </v-expansion-panel>

        </v-expansion-panels>
      </div>
    </v-container>
  </section>
</template>

<script setup lang="ts">
const { faqs } = useFestivalData();
</script>

<style scoped lang="scss">
$primary-rgb: var(--v-theme-primary);
$bg-dark: #0a0a0a;
$panel-bg-closed: #141414;
$panel-bg-open: #1a1a1a;

.faq-section {
  background-color: $bg-dark;
  position: relative;
}

/* 共通ノイズ */
.bg-noise {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E");
  pointer-events: none;
  z-index: 1;
}

/* 巨大背景文字 */
.bg-huge-text {
  position: absolute;
  bottom: 10%;
  left: 50%;
  transform: translateX(-50%);
  font-size: 25vw;
  font-weight: 900;
  color: transparent;
  -webkit-text-stroke: 2px rgba(255, 255, 255, 0.02);
  z-index: 0;
  line-height: 1;
  pointer-events: none;
}

/* ----------------------------------------------
   Cyber Panel Styles (Vuetify Overrides)
---------------------------------------------- */
.cyber-panels {
  /* パネル間の隙間を調整 */
  --v-theme-surface: transparent; 
}

/* パネル本体 */
.cyber-panel {
  background-color: $panel-bg-closed !important;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  /* ホバー時 */
  &:hover {
    border-color: rgba($primary-rgb, 0.5);
    box-shadow: 0 0 15px rgba($primary-rgb, 0.2);
  }

  /* 開いている時 (Vuetifyが付与するクラス) */
  &.v-expansion-panel--active {
    background-color: $panel-bg-open !important;
    border-color: rgb($primary-rgb);
    box-shadow: 0 0 30px rgba($primary-rgb, 0.4);

    /* 開いたときのタイトル文字色 */
    :deep(.v-expansion-panel-title__overlay) {
      opacity: 0.05; /* 少し明るくする */
      background-color: rgb($primary-rgb);
    }
  }

  /* 角丸を無効化してソリッドに */
  &.rounded-0 {
    border-radius: 0 !important;
  }
}

/* タイトル部分 (Q) */
.cyber-panel-title {
  /* アイコンの色をプライマリーに */
  :deep(.v-expansion-panel-title__icon) {
    color: rgb($primary-rgb) !important;
    opacity: 0.8;
    transition: transform 0.3s ease;
  }
  
  /* 開いたときにアイコンを回転 */
  &.v-expansion-panel-title--active :deep(.v-expansion-panel-title__icon) {
     transform: rotate(180deg);
     opacity: 1;
  }
}

/* Qマーク装飾 */
.q-mark {
  font-size: 2.5rem;
  font-weight: 900;
  color: rgb($primary-rgb);
  text-shadow: 0 0 10px rgba($primary-rgb, 0.6);
  opacity: 0.9;
}

/* テキスト部分 (A) */
.cyber-panel-text {
  /* 回答エリアの上部に境界線を追加 */
  border-top: 1px dashed rgba(255, 255, 255, 0.1);
  padding-top: 24px;
}

/* Aマーク装飾 */
.a-mark {
  font-size: 2rem;
  font-weight: 900;
  color: rgba(255, 255, 255, 0.3); /* Aは少し控えめに */
}

/* ユーティリティ */
.lh-1 { line-height: 1; }
</style>
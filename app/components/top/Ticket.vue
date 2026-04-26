<template>
  <section id="ticket" class="ticket-section position-relative overflow-hidden py-10 py-md-16">
    
    <div class="bg-noise"></div>
    
    <div class="bg-huge-text en-font">
      TICKET
    </div>

    <v-container class="position-relative z-10">
      <div class="d-flex align-center mb-12">
        <h3 class="section-title text-h3 text-md-h2 font-weight-black text-white en-font">
          TICKET
        </h3>
        <div class="title-line ml-6"></div>
      </div>

      <v-row justify="center" class="mb-16">
        <v-col 
          v-for="ticket in tickets" 
          :key="ticket.id" 
          cols="12" 
          md="4"
          class="d-flex"
        >
          <div 
            class="ticket-card w-100 d-flex flex-column"
            :class="{ 'is-soldout': ticket.status === 'soldout' }"
          >
            <div class="notch notch-left"></div>
            <div class="notch notch-right"></div>
            <div class="notch-line"></div>

            <div class="card-header pt-8 px-6 text-center">
              <h4 class="text-h5 font-weight-black en-font text-white mb-2 tracking-wide">
                {{ ticket.name }}
              </h4>
              <p class="text-caption text-grey-lighten-1 font-weight-bold">{{ ticket.note }}</p>
            </div>

            <div class="card-body pb-8 px-6 d-flex flex-column flex-grow-1 justify-end">
              <div class="price-display text-center mb-6">
                <span class="currency text-h6 text-primary font-weight-bold mr-1">¥</span>
                <span class="amount text-h3 font-weight-black en-font text-white text-glow">
                  {{ ticket.price.toLocaleString() }}
                </span>
                <span class="tax text-caption text-grey ml-1">(tax in)</span>
              </div>

              <div class="action-area position-relative">
                <v-btn
                  v-if="ticket.status === 'sale'"
                  :href="ticket.link"
                  target="_blank"
                  color="primary"
                  size="x-large"
                  block
                  rounded="0"
                  class="button-neon font-weight-black"
                >
                  BUY TICKET
                  <v-icon end icon="mdi-ticket-confirmation-outline" class="ml-2"></v-icon>
                </v-btn>

                <div v-else-if="ticket.status === 'soldout'" class="soldout-overlay">
                  <div class="stamp-box">
                    <span class="stamp-text en-font">SOLD OUT</span>
                  </div>
                </div>

                <v-btn
                  v-else
                  disabled
                  block
                  rounded="0"
                  variant="outlined"
                  class="button-disabled"
                >
                  COMING SOON
                </v-btn>
              </div>
            </div>
          </div>
        </v-col>
      </v-row>

      <div class="playguide-area position-relative z-10 text-center">
        <p class="text-h6 font-weight-bold mb-6 text-white tracking-widest en-font">
          <v-icon icon="mdi-arrow-down" color="primary" class="mr-2 anim-bounce"></v-icon>
          PLAYGUIDE
          <v-icon icon="mdi-arrow-down" color="primary" class="ml-2 anim-bounce"></v-icon>
        </p>
        
        <div class="d-flex justify-center flex-wrap gap-4">
          <v-btn
            v-for="pg in playguides"
            :key="pg.name"
            :href="pg.url"
            target="_blank"
            variant="outlined"
            color="white"
            rounded="0"
            size="large"
            class="button-ghost px-8"
          >
            {{ pg.name }}
            <v-icon end icon="mdi-open-in-new" size="small" class="ml-2"></v-icon>
          </v-btn>
        </div>
      </div>

    </v-container>
  </section>
</template>

<script setup lang="ts">
const { tickets, playguides } = useFestivalData()

</script>

<style scoped lang="scss">
$primary-rgb: var(--v-theme-primary);
$bg-dark: #0a0a0a;
$card-bg: #141414;

.ticket-section {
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
  top: 10%;
  right: -5%;
  font-size: 15vw;
  font-weight: 900;
  color: transparent;
  -webkit-text-stroke: 2px rgba(255, 255, 255, 0.03);
  z-index: 0;
  line-height: 1;
  pointer-events: none;
}

.title-line {
  height: 2px;
  width: 100px;
  background: rgb($primary-rgb);
  box-shadow: 0 0 10px rgba($primary-rgb, 0.6);
}

/* ----------------------------------------------
   Ticket Card Styles
---------------------------------------------- */
.ticket-card {
  background-color: $card-bg;
  border: 1px solid rgba(255, 255, 255, 0.1);
  position: relative;
  transition: all 0.3s ease;
  
  /* カード自体のホバー効果 */
  &:hover {
    border-color: rgba($primary-rgb, 0.5);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
    transform: translateY(-5px);
    
    .text-glow {
      text-shadow: 0 0 20px rgba($primary-rgb, 0.8);
    }
  }
}

/* ノッチ（切れ込み） */
.notch {
  position: absolute;
  top: 65%; /* 切れ込みの位置 */
  width: 30px;
  height: 30px;
  background-color: $bg-dark; /* 背景色と同じにして穴が開いているように見せる */
  border-radius: 50%;
  z-index: 2;
  border: 1px solid rgba(255, 255, 255, 0.1); /* 枠線をつなげるための微調整 */
  
  &.notch-left {
    left: -16px;
    border-right-color: transparent; /* 内側の線は消す */
  }
  
  &.notch-right {
    right: -16px;
    border-left-color: transparent;
  }
}

/* 点線（ミシン目） */
.notch-line {
  position: absolute;
  top: 65%;
  left: 15px;
  right: 15px;
  height: 30px; /* ノッチの高さに合わせる */
  border-bottom: 2px dashed rgba(255, 255, 255, 0.1);
  pointer-events: none;
}

/* 価格の発光 */
.text-glow {
  transition: text-shadow 0.3s ease;
}

/* ----------------------------------------------
   Button Styles
---------------------------------------------- */
.button-neon {
  border: 1px solid rgb($primary-rgb);
  background: rgba($primary-rgb, 0.1);
  box-shadow: 0 0 15px rgba($primary-rgb, 0.2);
  transition: all 0.2s ease;

  &:hover {
    background: rgb($primary-rgb);
    color: white;
    box-shadow: 0 0 30px rgba($primary-rgb, 0.6);
  }
}

.button-disabled {
  border-color: rgba(255,255,255,0.1) !important;
  color: rgba(255,255,255,0.3) !important;
}

.button-ghost {
  border-color: rgba(255,255,255,0.3);
  &:hover {
    border-color: white;
    background: white;
    color: black !important;
  }
}

/* ----------------------------------------------
   Sold Out Effect
---------------------------------------------- */
.is-soldout {
  opacity: 0.7;
  filter: grayscale(0.8);
  pointer-events: none; /* クリック不可に */
}

.soldout-overlay {
  height: 56px; /* ボタンと同じ高さ */
  display: flex;
  align-items: center;
  justify-content: center;
}

.stamp-box {
  border: 3px solid #ff3333;
  padding: 4px 20px;
  transform: rotate(-8deg);
  background: rgba(255, 0, 0, 0.1);
  mask-image: url("data:image/svg+xml,%3Csvg width='200' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E");
  -webkit-mask-image: url("data:image/svg+xml,%3Csvg width='200' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E"); 
}

.stamp-text {
  color: #ff3333;
  font-size: 1.5rem;
  font-weight: 900;
  letter-spacing: 0.1em;
}

/* ----------------------------------------------
   Utility
---------------------------------------------- */
.tracking-wide { letter-spacing: 0.1em; }
.tracking-widest { letter-spacing: 0.2em; }
.gap-4 { gap: 16px; }

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(5px); }
}
.anim-bounce {
  animation: bounce 2s infinite;
}
</style>
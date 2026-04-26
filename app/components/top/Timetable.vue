<template>
  <section id="timetable" class="timetable-section position-relative overflow-hidden py-10 py-md-16">
    
    <div class="bg-noise"></div>
    
    <div class="bg-huge-text en-font">
      SCHEDULE
    </div>

    <v-container class="position-relative z-10">
      <div class="d-flex align-center justify-end mb-8">
        <div class="title-line mr-6"></div>
        <h3 class="section-title text-h3 text-md-h2 font-weight-black text-white en-font text-right">
          TIMETABLE
        </h3>
      </div>

      <div class="monitor-frame position-relative">
        
        <div class="blurred-content pa-6 pa-md-10">
          <div v-for="i in 6" :key="i" class="dummy-row d-flex align-center mb-6">
            <div class="dummy-time text-h5 font-weight-bold text-grey-darken-2 mr-8">
              {{ 12 + i }}:00
            </div>
            <div class="dummy-bar flex-grow-1"></div>
          </div>
        </div>

        <div class="overlay-lock d-flex align-center justify-center flex-column">
          
          <div class="caution-stripe mb-6"></div>
          
          <div class="lock-icon-wrapper mb-4">
            <v-icon icon="mdi-lock-outline" size="60" color="primary" class="glitch-icon"></v-icon>
          </div>

          <h4 class="text-h4 text-md-h3 font-weight-black text-white en-font tracking-widest glitch-text" data-text="COMING SOON...">
            COMING SOON...
          </h4>
          
          <p class="text-grey-lighten-1 mt-4 font-weight-bold tracking-wide">
            TIMETABLE ENCRYPTED
          </p>
          <p class="text-caption text-grey-darken-1">
            後日公開予定
          </p>

          <div class="caution-stripe mt-8"></div>
        </div>

        <div class="corner-bracket top-left"></div>
        <div class="corner-bracket top-right"></div>
        <div class="corner-bracket bottom-left"></div>
        <div class="corner-bracket bottom-right"></div>
      </div>

    </v-container>
  </section>
</template>

<style scoped lang="scss">
$primary-rgb: var(--v-theme-primary);

.timetable-section {
  background-color: #0a0a0a; /* Venueよりさらに深い黒 */
  position: relative;
  min-height: 600px;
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
  bottom: -5%;
  left: -2%;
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
   Monitor Frame Style
---------------------------------------------- */
.monitor-frame {
  background: rgba(20, 20, 20, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.1);
  overflow: hidden; /* はみ出し防止 */
  min-height: 400px;
  display: grid;
  place-items: center; /* 中身を強制中央揃え */
}

/* ぼかし背景（ダミーデータ） */
.blurred-content {
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  filter: blur(12px) opacity(0.3); /* 強烈にぼかす */
  pointer-events: none;
  z-index: 0;
}

.dummy-bar {
  height: 40px;
  background: rgba(255, 255, 255, 0.1);
  width: 100%;
}

/* オーバーレイ（Coming Soon表示） */
.overlay-lock {
  position: relative;
  z-index: 2;
  text-align: center;
  width: 100%;
}

/* ストライプライン */
.caution-stripe {
  width: 100%;
  max-width: 300px;
  height: 4px;
  background: repeating-linear-gradient(
    45deg,
    rgb($primary-rgb),
    rgb($primary-rgb) 10px,
    transparent 10px,
    transparent 20px
  );
  opacity: 0.7;
}

/* ----------------------------------------------
   Glitch Effects
---------------------------------------------- */
.glitch-text {
  position: relative;
  
  /* グリッチのコピーレイヤーを作成 */
  &::before, &::after {
    content: attr(data-text);
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: #0a0a0a; /* 背景色と同じにして切り抜く */
  }

  &::before {
    left: 2px;
    text-shadow: -1px 0 #ff00c1;
    clip-path: inset(44% 0 61% 0);
    animation: glitch-anim-1 2.5s infinite linear alternate-reverse;
  }

  &::after {
    left: -2px;
    text-shadow: -1px 0 #00fff9;
    clip-path: inset(50% 0 30% 0);
    animation: glitch-anim-2 3s infinite linear alternate-reverse;
  }
}

.glitch-icon {
  animation: pulse-glitch 2s infinite;
}

@keyframes glitch-anim-1 {
  0% { clip-path: inset(20% 0 80% 0); }
  20% { clip-path: inset(60% 0 10% 0); }
  40% { clip-path: inset(40% 0 50% 0); }
  60% { clip-path: inset(80% 0 5% 0); }
  80% { clip-path: inset(10% 0 70% 0); }
  100% { clip-path: inset(30% 0 20% 0); }
}

@keyframes glitch-anim-2 {
  0% { clip-path: inset(10% 0 60% 0); }
  20% { clip-path: inset(30% 0 10% 0); }
  40% { clip-path: inset(70% 0 30% 0); }
  60% { clip-path: inset(5% 0 80% 0); }
  80% { clip-path: inset(50% 0 40% 0); }
  100% { clip-path: inset(0% 0 10% 0); }
}

@keyframes pulse-glitch {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.8; transform: scale(0.95); }
  52% { opacity: 0.5; transform: scale(1.1) translateX(2px); }
  54% { opacity: 1; transform: scale(1); }
}

/* ----------------------------------------------
   Corner Brackets (四隅の枠)
---------------------------------------------- */
.corner-bracket {
  position: absolute;
  width: 20px;
  height: 20px;
  border-color: rgba($primary-rgb, 0.7);
  border-style: solid;
  pointer-events: none;
  
  &.top-left { top: 0; left: 0; border-width: 2px 0 0 2px; }
  &.top-right { top: 0; right: 0; border-width: 2px 2px 0 0; }
  &.bottom-left { bottom: 0; left: 0; border-width: 0 0 2px 2px; }
  &.bottom-right { bottom: 0; right: 0; border-width: 0 2px 2px 0; }
}

/* Utility */
.tracking-widest { letter-spacing: 0.25em !important; }
.tracking-wide { letter-spacing: 0.1em !important; }
</style>
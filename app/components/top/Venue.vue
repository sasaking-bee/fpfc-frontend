<template>
  <section id="venue" class="venue-section position-relative overflow-hidden py-10 py-md-16">
    
    <div class="bg-noise"></div>
    
    <div class="bg-huge-text en-font">
      HILL VALLEY
    </div>

    <v-container class="position-relative z-10">
      <div class="d-flex align-center mb-12">
        <h3 class="section-title text-h3 text-md-h2 font-weight-black text-white en-font">
          VENUE
        </h3>
        <div class="title-line ml-6"></div>
      </div>

      <v-row align="center" justify="center">
        <v-col cols="12" md="7" class="position-relative">
          <div class="image-wrapper">
            <v-img
              src="/img/top/venue-top.jpg"
              height="500"
              cover
              class="venue-img grayscale-hover"
            ></v-img>
            <div class="img-border"></div>
          </div>
        </v-col>

        <v-col cols="12" md="6" class="mt-n16 mt-md-0 ml-md-n16 position-relative z-20">
          <div class="info-card glass-panel pa-8 pa-md-10">
            <div class="d-flex align-start mb-4">
              <v-icon icon="mdi-map-marker" color="primary" size="x-large" class="mt-1 mr-4"></v-icon>
              <div>
                <p class="text-caption text-grey-lighten-1 en-font tracking-widest mb-2">
                  TOKYO / SHINJUKU
                </p>
                <h4 class="text-h4 text-md-h3 font-weight-black text-white mb-4 lh-tight">
                  新宿<br />
                  HILL VALLEY STUDIO
                </h4>
                <p class="text-body-1 text-grey-lighten-2 font-weight-bold mb-6">
                  東京都新宿区新宿5丁目18-18
                </p>
                
                <div class="d-flex flex-wrap gap-4">
                  <v-btn
                    href="https://www.google.com/maps/place/HILL+VALLEY+STUDIO/@35.694062,139.706421,17z/data=!3m1!4b1!4m6!3m5!1s0x60188cdbff9b2351:0x5a429687f8cfb2a!8m2!3d35.694062!4d139.706421!16s%2Fg%2F1s04hb3gt?entry=ttu&g_ep=EgoyMDI2MDMyNC4wIKXMDSoASAFQAw%3D%3D" 
                    target="_blank"
                    variant="outlined"
                    color="white"
                    size="large"
                    rounded="0"
                    class="button-modern px-8"
                  >
                    Google Maps
                    <v-icon end icon="mdi-arrow-top-right" class="ml-2"></v-icon>
                  </v-btn>
                </div>
              </div>
            </div>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<style scoped lang="scss">
$primary-rgb: var(--v-theme-primary);

.venue-section {
  background-color: #111;
  position: relative;
}

.bg-noise {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E");
  pointer-events: none;
  z-index: 1;
}

.bg-huge-text {
  position: absolute;
  top: 20%;
  right: -5%;
  font-size: 12vw;
  font-weight: 900;
  color: transparent;
  -webkit-text-stroke: 2px rgba(255, 255, 255, 0.03);
  z-index: 0;
  line-height: 1;
  writing-mode: vertical-rl; /* 縦書きにして変化をつける */
  pointer-events: none;
}

.title-line {
  height: 2px;
  width: 100px;
  background: rgb($primary-rgb);
  box-shadow: 0 0 10px rgba($primary-rgb, 0.6);
}

.image-wrapper {
  position: relative;
}

.venue-img {
  filter: grayscale(100%) contrast(1.2);
  transition: filter 0.5s ease;
}

.image-wrapper:hover .venue-img {
  filter: grayscale(0%) contrast(1);
}

.img-border {
  position: absolute;
  top: 20px;
  left: -20px;
  width: 100%;
  height: 100%;
  border: 2px solid rgba($primary-rgb, 0.5);
  z-index: -1;
  transition: transform 0.3s ease;
}

.image-wrapper:hover .img-border {
  transform: translate(-10px, 10px);
}

.glass-panel {
  background: rgba(20, 20, 20, 0.7); 
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
  
  border-radius: 0; 
}

.lh-tight {
  line-height: 1.2 !important;
}

.tracking-widest {
  letter-spacing: 0.2em !important;
}

.button-modern {
  border: 1px solid rgba(255,255,255,0.5);
  transition: all 0.3s ease;
  
  &:hover {
    background-color: white !important;
    color: black !important;
    border-color: white;
  }
}
</style>
<template>
  <section class="hero-section d-flex align-center position-relative overflow-hidden">
    
    <!-- Background Image with 50% opacity -->
    <div class="hero-bg-image" :style="{ backgroundImage: `url(${HERO_IMAGE_PATH})` }"></div>
    <div class="hero-bg-overlay"></div>
    <div class="hero-bg-noise"></div>
    
    <!-- Large decorative date in the background for impact -->
    <div class="bg-huge-date en-font">
      {{ props.date }}
    </div>

    <v-container class="position-relative z-10 fill-height d-flex flex-column justify-center py-8 py-md-16">
      <v-row>
        <v-col cols="12" md="10" lg="8">
          <div class="hero-content-wrapper text-left pt-16">
            
            <div class="status-badge mb-4">
              <span class="en-font font-weight-black text-uppercase px-4 py-1">
                {{ STATUS_TEXT }}
              </span>
            </div>

            <div class="hero-jp-title-area mb-8">
              <h2 class="hero-jp-title en-font font-weight-black text-white">
                #FPFC2026
              </h2>
              <div class="title-underline mt-2"></div>
            </div>

            <h1 class="d-none">{{ props.title }}</h1>
            
            <div class="hero-info-box">
              <div class="hero-date en-font mb-4">
                <span class="hero-year d-block text-secondary font-weight-bold">2026</span>
                <div class="hero-main-date d-flex align-end">
                  <span class="date-nums font-weight-black text-white lh-1">
                    {{ props.date?.substring(5) }}
                  </span>
                  <span class="day-label ml-4 mb-2 text-h4 font-weight-black text-primary">
                    {{ dayOfWeek }}
                  </span>
                </div>
              </div>

              <div class="hero-location-box d-flex align-center mt-6">
                <div class="v-line mr-6"></div>
                <h2 class="text-h4 text-md-h2 font-weight-black text-white en-font tracking-widest text-uppercase">
                  {{ props.location }}
                </h2>
              </div>
            </div>

            <div class="mt-12 action-area-hero">
              <v-btn
                @click="handleScroll('#ticket')"
                color="primary"
                size="x-large"
                rounded="0"
                variant="flat"
                class="px-12 font-weight-black text-black button-rock-impact text-h5"
              >
                GET TICKET
                <v-icon end icon="mdi-arrow-right" class="ml-4"></v-icon>
              </v-btn>
            </div>

          </div>
        </v-col>
      </v-row>
    </v-container>

    <CommonScrollDown />
    
  </section>
</template>

<script setup lang="ts">
import { useGoTo } from 'vuetify';

const { getDayOfWeek } = useDateFormat()
const goTo = useGoTo()

const props = defineProps<{
  title: string
  date: string
  location: string
}>()

const HERO_IMAGE_PATH = '/img/top/fpfc-hero.svg'
const STATUS_TEXT = 'LIVE INFO'

const dayOfWeek = computed(() => getDayOfWeek(props.date || ''))

const handleScroll = (target: string) => {
  goTo(target, { duration: 1000, offset: -80, easing: 'easeInOutCubic' })
}
</script>

<style scoped lang="scss">
$primary-color: #ffffff;
$accent-color: var(--v-theme-primary);

.hero-section {
  min-height: 100vh; 
  background-color: #111;
  position: relative;
  overflow: hidden;
}

.hero-bg-image {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  opacity: 0.3; /* 50% transparency */
  z-index: 0;
  filter: contrast(1.2) brightness(0.8);
}

.hero-bg-overlay {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: linear-gradient(135deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 100%);
  z-index: 1;
}

.hero-bg-noise {
  opacity: 0.1;
  z-index: 2;
}

.bg-huge-date {
  position: absolute;
  top: 50%;
  right: -5%;
  transform: translateY(-50%) rotate(5deg);
  font-size: 25vw;
  font-weight: 900;
  color: transparent;
  -webkit-text-stroke: 1px rgba(255, 255, 255, 0.05);
  z-index: 1;
  line-height: 0.8;
  pointer-events: none;
  white-space: nowrap;
}

.status-badge {
  span {
    background-color: $accent-color;
    color: #000;
    font-size: 1.2rem;
    letter-spacing: 0.2em;
    display: inline-block;
  }
}

.hero-jp-title {
  font-size: clamp(2.5rem, 5vw, 4.5rem);
  line-height: 1.1;
  letter-spacing: 0.05em;
  text-shadow: 0 5px 15px rgba(0,0,0,0.5);
}

.title-underline {
  width: 15rem;
  height: clamp(4px, 1vw, 8px);
  background: $accent-color;
  box-shadow: 0 0 15px rgba(255, 255, 255, 0.2);
}

.hero-content-wrapper {
  position: relative;
  z-index: 10;
}

.hero-year {
  font-size: 2rem;
  letter-spacing: 0.5em;
  opacity: 0.7;
}

.date-nums {
  font-size: clamp(6rem, 15vw, 12rem);
  letter-spacing: -0.05em;
}

.v-line {
  width: 8px;
  height: 120px;
  background-color: $accent-color;
  box-shadow: 0 0 20px rgba(255, 255, 255, 0.3);

  @media (max-width: 600px) {
    height: 60px;
    width: 4px;
  }
}

.button-rock-impact {
  transition: all 0.3s cubic-bezier(0.165, 0.84, 0.44, 1);
  letter-spacing: 0.1em;
  border: 2px solid transparent;

  &:hover {
    transform: translate(5px, -5px);
    box-shadow: -10px 10px 0px $accent-color !important;
    background-color: #fff !important;
  }
}

.tracking-widest {
  letter-spacing: 0.1em;
  line-height: 1.2;
}

@media (max-width: 600px) {
  .date-nums {
    font-size: 5rem;
  }
  .day-label {
    font-size: 1.5rem !important;
  }
}
</style>
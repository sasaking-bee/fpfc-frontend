<template>
  <section id="venue" class="venue-section">
    <header class="venue-heading">
      <p class="section-kicker en-font">VENUE</p>
      <h2 class="venue-heading__title en-font">VENUE</h2>
    </header>

    <v-img
      src="/img/top/venue-top.jpg"
      alt=""
      height="220"
      cover
      class="venue-image"
    />

    <div class="venue-content">
      <p class="venue-area en-font">TOKYO / SHINJUKU</p>
      <h3 class="venue-name">
        新宿<br>
        HILL VALLEY STUDIO
      </h3>
      <p class="venue-address">東京都新宿区新宿5丁目18-18</p>
      <v-btn
        href="https://www.google.com/maps/place/HILL+VALLEY+STUDIO/@35.694062,139.706421,17z/data=!3m1!4b1!4m6!3m5!1s0x60188cdbff9b2351:0x5a429687f8cfb2a!8m2!3d35.694062!4d139.706421!16s%2Fg%2F1s04hb3gt?entry=ttu&g_ep=EgoyMDI2MDMyNC4wIKXMDSoASAFQAw%3D%3D"
        target="_blank"
        rel="noopener noreferrer"
        variant="outlined"
        append-icon="mdi-arrow-top-right"
        block
      >
        Google Maps
      </v-btn>
    </div>
  </section>
</template>

<style scoped lang="scss">
.venue-section {
  scroll-margin-top: 80px;
}

.venue-heading {
  margin-bottom: 24px;
}

.venue-heading__title {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
}

.venue-image {
  border-radius: var(--radius-card);
}

.venue-content {
  padding-top: 24px;
}

.venue-area {
  margin: 0 0 10px;
  color: var(--color-text-secondary);
  font-size: 11px;
  font-weight: 600;
}

.venue-name {
  margin: 0 0 16px;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.45;
}

.venue-address {
  margin: 0 0 24px;
  color: var(--color-text-secondary);
  font-size: 14px;
  line-height: 1.7;
}

@media (max-width: 768px) {
  .venue-section {
    display: grid;
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    gap: 24px;
    align-items: start;
  }

  .venue-heading {
    grid-column: 1 / -1;
    margin-bottom: 0;
  }

  .venue-content {
    padding-top: 0;
  }
}

@media (max-width: 480px) {
  .venue-section {
    grid-template-columns: 1fr;
  }
}
</style>

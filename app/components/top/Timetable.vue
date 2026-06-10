<template>
  <section id="timetable" class="content-section">
    <header class="section-heading">
      <span class="section-heading__number num-font">01</span>
      <div>
        <p class="section-kicker en-font">SCHEDULE</p>
        <h2 class="section-heading__title en-font">TIMETABLE</h2>
      </div>
    </header>

    <div class="timetable-notice surface-panel">
      <v-icon icon="mdi-lock-outline" size="28" class="timetable-icon" />
      <div>
        <h3 class="timetable-title en-font">COMING SOON...</h3>
        <p class="timetable-status en-font">TIMETABLE ENCRYPTED</p>
        <p class="timetable-note">後日公開予定</p>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.content-section {
  scroll-margin-top: 80px;
}

.timetable-notice {
  display: grid;
  grid-template-columns: 44px 1fr;
  gap: 16px;
  padding: 28px;
}

.timetable-icon {
  color: var(--color-text-secondary);
}

.timetable-title {
  margin: 0 0 8px;
  font-size: 20px;
  font-weight: 700;
}

.timetable-status,
.timetable-note {
  margin: 0;
  color: var(--color-text-secondary);
  font-size: 13px;
  line-height: 1.7;
}
</style>

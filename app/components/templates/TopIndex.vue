<template>
  <div>
    <TopHero
      :title="FESTIVAL_NAME"
      :date="FESTIVAL_DATE"
      :location="LOCATION_NAME"
    />

    <div class="media-container page-section">
      <div class="media-two-column top-content">
        <aside class="media-sidebar top-content__venue">
          <TopVenue />
        </aside>

        <main class="media-main top-content__main">
          <TopTimetable />
          <TopTicket />
          <TopFaq :faqs="faqs" />
        </main>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const {
  FESTIVAL_NAME,
  FESTIVAL_DATE,
  LOCATION_NAME,
  faqs,
} = useFestivalData()
</script>

<style scoped>
@media (min-width: 769px) {
  .top-content {
    grid-template-areas: "main venue";
  }

  .top-content__main {
    grid-area: main;
  }

  .top-content__venue {
    grid-area: venue;
    position: sticky;
    top: 96px;
  }
}
</style>

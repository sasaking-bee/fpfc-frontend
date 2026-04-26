<template>
  <div>
    <TopHero 
      :title="FESTIVAL_NAME" 
      :date="FESTIVAL_DATE" 
      :location="LOCATION_NAME" 
    />

    <TopVenue />

    <TopTimetable />

    <TopTicket />

    <TopFaq :faqs="faqs" />
  </div>
</template>

<script setup lang="ts">
const { 
  FESTIVAL_NAME, 
  FESTIVAL_DATE, 
  LOCATION_NAME, 
  faqs 
} = useFestivalData()
</script>
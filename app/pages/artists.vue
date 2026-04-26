<template>
  <div>
    <TopArtist :artists="artists" />
  </div>
</template>

<script setup lang="ts">
const { artists } = useFestivalData()

useHead({
  title: 'ARTISTS | FUCKIN\' PUNK FAN CLUB',
  meta: [
    { name: 'description', content: '出演アーティスト一覧' }
  ]
})
</script>
<template>
  <section id="artist" class="artist-section position-relative overflow-hidden py-10 py-md-16">
    
    <div class="bg-noise"></div>
    
    <div class="bg-huge-text en-font bg-huge-text--top-right">
      ARTISTS
    </div>

    <v-container class="position-relative z-10">
      
      <div class="d-flex align-center mb-12">
        <h3 class="section-title text-h3 text-md-h2 font-weight-black text-white en-font">
          ARTIST
        </h3>
        <div class="title-line ml-6"></div>
      </div>

      <v-row justify="center">
        <v-col 
          v-for="artist in artists" 
          :key="artist.id" 
          cols="12" 
          sm="6" 
          md="4"
        >
          <v-card 
            class="artist-card mx-auto fill-height d-flex flex-column"
            rounded="0"
            variant="outlined"
            :href="artist.link"
            target="_blank"
          >
            <div class="image-frame">
              <v-img 
                :src="artist.image" 
                height="320" 
                cover 
                class="artist-img"
              ></v-img>
              <div class="img-overlay"></div>
            </div>

            <v-card-title class="artist-name text-h5 font-weight-black text-center py-6 en-font text-wrap text-white">
              {{ artist.name }}
            </v-card-title>
          </v-card>
        </v-col>
      </v-row>
      
      <div class="text-center mt-16">
        <p class="and-more-text text-h5 font-weight-black text-white en-font">
          ...17 bands!!!!
        </p>
        <div class="more-line mt-2 mx-auto"></div>
      </div>

    </v-container>
  </section>
</template>

<script setup lang="ts">
// Propsの型定義
interface Artist {
  id: number
  name: string
  image: string
  link: string
}

defineProps<{
  artists: Artist[]
}>()
</script>

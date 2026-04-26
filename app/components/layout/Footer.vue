<template>
  <v-footer class="footer-section d-flex flex-column py-12">
    
    <div class="d-flex flex-wrap justify-center gap-4 mb-8">
      <v-btn 
         v-for="sns in socialLinks" 
        :key="sns.name"
        :href="sns.url"
        target="_blank"
        variant="outlined" 
        color="white" 
        icon
        rounded="0"
        size="large"
        class="social-btn"
        :aria-label="sns.name"
      >
        <svg 
          v-if="sns.isSvg" 
          style="width: 24px; height: 24px;"
          class="social-icon"
        >
          <path fill="currentColor" :d="sns.svgPath" />
        </svg>

        <v-icon v-else size="28" class="social-icon">{{ sns.icon }}</v-icon>
        
      </v-btn>
    </div>

    <div class="text-white text-caption en-font font-weight-bold footer-tracking">
      &copy; {{ new Date().getFullYear() }} FUCKIN' PUNK FAN CLUB.
    </div>

  </v-footer>
</template>

<script setup lang="ts">
const { socialLinks } = useSiteConfig()
</script>

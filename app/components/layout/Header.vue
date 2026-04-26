<template>
  <v-app-bar 
    app 
    fixed 
    flat 
    height="80" 
    class="header-bar border-b-white"
  >
    <template v-slot:prepend>
      <nuxt-link to="/" class="d-flex align-center text-decoration-none nav-logo-area ml-2">
        <v-img
          src="/img/top/fpfc-logo.png"
          alt="FUCKIN' PUNK FAN CLUB"
          width="60" 
          class="mr-4 logo-img"
        ></v-img>
        
        <div class="d-none d-sm-block">
          <h1 class="text-subtitle-1 font-weight-black text-white lh-1 ls-1">
            FUCKIN' PUNK
          </h1>
          <p class="text-caption text-grey lh-1 ls-2">
            FAN CLUB
          </p>
        </div>
      </nuxt-link>
    </template>

    <v-spacer></v-spacer>

    <div class="d-none d-md-flex align-center h-100">
      <div class="nav-items h-100 d-flex">
        <button
          v-for="item in menuItems"
          :key="item.title"
          @click="handleNavigation(item.target)"
          class="nav-btn en-font"
        >
          <span class="nav-text">{{ item.title }}</span>
          <span class="nav-bg"></span>
        </button>
      </div>
    </div>

    <div class="d-md-none pr-2">
      <v-btn 
        icon 
        variant="text" 
        @click="toggleDrawer" 
        color="white"
        rounded="0"
        class="menu-btn"
      >
        <div class="hamburger-lines">
          <span></span>
          <span></span>
        </div>
      </v-btn>
    </div>
  </v-app-bar>
</template>

<script setup lang="ts">
import { useGoTo } from 'vuetify'

const { menuItems } = useSiteConfig()
const { toggleDrawer } = useUiState()
const goTo = useGoTo()
const router = useRouter()
const route = useRoute()

const handleNavigation = async (target: string) => {
  if (target.startsWith('/')) {
    await router.push(target)
    return
  }

  if (target.startsWith('#')) {
    if (route.path !== '/') {
      await router.push('/')
      setTimeout(() => {
        goTo(target, { duration: 800, offset: -80, easing: 'easeInOutCubic' })
      }, 300)
    } else {
      goTo(target, { duration: 800, offset: -80, easing: 'easeInOutCubic' })
    }
  }
}
</script>

<style scoped lang="scss">
/* ヘッダー全体の設定 */
.header-bar {
  background: rgba(0, 0, 0, 0.85) !important; /* 少し透ける黒 */
  backdrop-filter: blur(10px); /* すりガラス効果 */
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}

.border-b-white {
  border-bottom: 1px solid rgba(255, 255, 255, 0.3) !important;
}

.border-l-white {
  border-left: 1px solid rgba(255, 255, 255, 0.3);
}

.lh-1 { line-height: 1; }
.ls-1 { letter-spacing: 0.1em; }
.ls-2 { letter-spacing: 0.2em; }

/* -------------------------------------------
   Navigation Button (Custom CSS)
   Vuetifyのv-btnを使わず、細かいアニメーション制御のためにbuttonタグを使用
------------------------------------------- */
.nav-btn {
  position: relative;
  height: 100%;
  padding: 0 24px;
  background: transparent;
  border: none;
  border-left: 1px solid rgba(255, 255, 255, 0.1); /* 区切り線 */
  color: #fff;
  font-weight: bold;
  font-size: 0.9rem;
  cursor: pointer;
  overflow: hidden;
  transition: color 0.3s;
  display: flex;
  align-items: center;

  /* ホバー時の背景アニメーション用の要素 */
  .nav-bg {
    position: absolute;
    top: 0; left: 0; width: 100%; height: 100%;
    background-color: #fff;
    transform: translateY(100%); /* 最初は下に隠しておく */
    transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    z-index: 0;
  }

  .nav-text {
    position: relative;
    z-index: 1;
  }

  &:hover {
    color: #000; /* テキストを黒に反転 */
    
    .nav-bg {
      transform: translateY(0); /* 白背景がスライドアップ */
    }
  }
}

/* -------------------------------------------
   Hamburger Menu (Custom)
------------------------------------------- */
.menu-btn {
  width: 48px;
  height: 48px;
}

.hamburger-lines {
  width: 24px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  align-items: flex-end; /* 右揃えで長さを変えるとおしゃれ */
  
  span {
    display: block;
    height: 2px;
    background-color: #fff;
    transition: width 0.3s;
    
    &:nth-child(1) { width: 24px; }
    &:nth-child(2) { width: 16px; }
  }
}

.menu-btn:hover .hamburger-lines span {
  width: 24px; /* ホバーで長さを揃える */
}

/* ロゴの調整 */
.logo-img {
  filter: brightness(0) invert(1); /* 黒いロゴ画像を強制的に白くする */
}
</style>
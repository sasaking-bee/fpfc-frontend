// plugins/vuetify.ts
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'
import { createVuetify } from 'vuetify'

export default defineNuxtPlugin((nuxtApp) => {
  const vuetify = createVuetify({
    ssr: true,
    theme: {
      defaultTheme: 'FPFCTheme',
      themes: {
        FPFCTheme: {
          dark: true,
          colors: {
            background: '#222222', 
            surface: '#222222',
            primary: '#FFFFFF',             
            secondary: '#808080',
            error: '#CF6679',
            info: '#232020',
            success: '#FFFFFF',
            warning: '#FFFFFF',
          },
        },
      },
    },
    
    defaults: {
      // ボタン: 白い枠線、黒い背景
      VBtn: {
        rounded: '0', 
        variant: 'outlined',
        height: 50, // 存在感を出すために高さを確保
        class: 'text-none font-weight-black letter-spacing-1',
        style: 'border-width: 2px;', // 枠線を太くして力強く
      },
      
      // カード: 黒背景に白い枠線
      VCard: {
        rounded: '0',
        variant: 'outlined',
        class: 'border-opacity-100', // 枠線をくっきりさせる
        style: 'border-width: 1px;',
      },
      
      // チップ: 白枠
      VChip: {
        rounded: '0',
        variant: 'outlined',
        class: 'font-weight-bold',
        style: 'border-width: 1px;',
      },
      
      // 入力フォーム: 下線のみ
      VTextField: {
        variant: 'underlined',
        color: 'primary',
      },

      // アイコン
      VIcon: {
        color: 'primary',
      }
    }
  })
  nuxtApp.vueApp.use(vuetify)
})
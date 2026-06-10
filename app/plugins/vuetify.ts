import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'

const lightColors = {
  background: '#ffffff',
  surface: '#ffffff',
  'surface-variant': '#f5f8fa',
  primary: '#08131a',
  secondary: '#5ac8b8',
  error: '#b22323',
  success: '#1e7b65',
  warning: '#916626',
  info: '#43709d',
  'on-background': '#08131a',
  'on-surface': '#08131a',
  'on-primary': '#ffffff',
  'on-secondary': '#08131a',
} as const

const darkColors = {
  background: '#08131a',
  surface: '#111d24',
  'surface-variant': '#202a30',
  primary: '#ffffff',
  secondary: '#5ac8b8',
  error: '#df7777',
  success: '#65bda8',
  warning: '#d5ac6c',
  info: '#8db2d6',
  'on-background': '#ffffff',
  'on-surface': '#ffffff',
  'on-primary': '#08131a',
  'on-secondary': '#08131a',
} as const

export default defineNuxtPlugin((nuxtApp) => {
  const vuetify = createVuetify({
    ssr: true,
    theme: {
      defaultTheme: 'FPFCLight',
      themes: {
        FPFCLight: {
          dark: false,
          colors: lightColors,
        },
        FPFCDark: {
          dark: true,
          colors: darkColors,
        },
      },
    },
    defaults: {
      VBtn: {
        height: 48,
        rounded: 'lg',
        variant: 'flat',
        class: 'text-none font-weight-bold',
      },
      VCard: {
        elevation: 0,
        rounded: 'lg',
        variant: 'outlined',
      },
      VChip: {
        rounded: 'lg',
        variant: 'outlined',
      },
      VTextField: {
        color: 'primary',
        density: 'comfortable',
        variant: 'outlined',
      },
      VTextarea: {
        color: 'primary',
        density: 'comfortable',
        variant: 'outlined',
      },
      VAppBar: {
        flat: true,
      },
      VNavigationDrawer: {
        elevation: 0,
      },
    },
  })

  nuxtApp.vueApp.use(vuetify)
})

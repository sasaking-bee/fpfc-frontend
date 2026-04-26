export const useUiState = () => {
  // NuxtのuseStateを使って状態を共有
  const isDrawerOpen = useState<boolean>('drawer-state', () => false)
  
  const toggleDrawer = () => {
    isDrawerOpen.value = !isDrawerOpen.value
  }

  const closeDrawer = () => {
    isDrawerOpen.value = false
  }

  return {
    isDrawerOpen,
    toggleDrawer,
    closeDrawer
  }
}
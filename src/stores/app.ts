/**
 * 应用全局状态管理
 */
import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'app-theme'

export const useAppStore = defineStore('app', () => {
  // 从 localStorage 加载主题
  function loadTheme(): Theme {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return (saved === 'dark' || saved === 'light') ? saved : 'light'
    } catch {
      return 'light'
    }
  }

  // 状态
  const theme = ref<Theme>(loadTheme())
  const sidebarCollapsed = ref(false)

  // 计算属性
  const isDark = computed(() => theme.value === 'dark')

  // 监听主题变化
  watch(theme, (newTheme) => {
    localStorage.setItem(STORAGE_KEY, newTheme)
    document.documentElement.classList.toggle('dark', newTheme === 'dark')
  }, { immediate: true })

  // 操作
  function toggleTheme() {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
  }

  function setTheme(newTheme: Theme) {
    theme.value = newTheme
  }

  function toggleSidebar() {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  return {
    theme,
    sidebarCollapsed,
    isDark,
    toggleTheme,
    setTheme,
    toggleSidebar,
  }
})

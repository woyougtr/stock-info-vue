/**
 * 自选股状态管理
 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

const STORAGE_KEY = 'watchlist'

export const useWatchlistStore = defineStore('watchlist', () => {
  // 从 localStorage 加载
  function loadFromStorage(): string[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY)
      return data ? JSON.parse(data) : []
    } catch {
      return []
    }
  }

  // 保存到 localStorage
  function saveToStorage(list: string[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
  }

  // 状态
  const stocks = ref<string[]>(loadFromStorage())
  
  // 计算属性
  const count = computed(() => stocks.value.length)
  const hasStocks = computed(() => stocks.value.length > 0)

  // 操作
  function add(code: string) {
    if (!stocks.value.includes(code)) {
      stocks.value.push(code)
      saveToStorage(stocks.value)
    }
  }

  function remove(code: string) {
    const index = stocks.value.indexOf(code)
    if (index > -1) {
      stocks.value.splice(index, 1)
      saveToStorage(stocks.value)
    }
  }

  function has(code: string): boolean {
    return stocks.value.includes(code)
  }

  function toggle(code: string) {
    if (has(code)) {
      remove(code)
    } else {
      add(code)
    }
  }

  function clear() {
    stocks.value = []
    saveToStorage(stocks.value)
  }

  return {
    stocks,
    count,
    hasStocks,
    add,
    remove,
    has,
    toggle,
    clear,
  }
})

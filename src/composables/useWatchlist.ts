/**
 * 自选股组合式函数
 */
import { computed } from 'vue'
import { useWatchlistStore } from '@/stores'

export function useWatchlist() {
  const store = useWatchlistStore()

  // 状态
  const stocks = computed(() => store.stocks)
  const count = computed(() => store.count)
  const hasStocks = computed(() => store.hasStocks)

  // 操作
  function add(code: string) {
    store.add(code)
  }

  function remove(code: string) {
    store.remove(code)
  }

  function has(code: string): boolean {
    return store.has(code)
  }

  function toggle(code: string) {
    store.toggle(code)
  }

  function clear() {
    store.clear()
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
}
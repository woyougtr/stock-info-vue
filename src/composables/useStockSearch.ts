/**
 * 股票搜索组合式函数
 */
import { ref, computed } from 'vue'
import { searchStock } from '@/modules/data'
import type { StockInfo } from '@/types'

export function useStockSearch() {
  const keyword = ref('')
  const results = ref<StockInfo[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const hasResults = computed(() => results.value.length > 0)
  const isEmpty = computed(() => keyword.value.trim() === '')

  async function search() {
    const kw = keyword.value.trim()
    if (!kw) {
      results.value = []
      return
    }

    loading.value = true
    error.value = null

    try {
      results.value = await searchStock(kw)
    } catch {
      error.value = '搜索失败'
      results.value = []
    } finally {
      loading.value = false
    }
  }

  function clear() {
    keyword.value = ''
    results.value = []
    error.value = null
  }

  return {
    keyword,
    results,
    loading,
    error,
    hasResults,
    isEmpty,
    search,
    clear,
  }
}

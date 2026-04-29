/**
 * 股票数据状态管理
 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { getKLineData, searchStock } from '@/modules/data'
import type { FullKLineData, KLinePeriod, StockInfo } from '@/types'

export const useStockStore = defineStore('stock', () => {
  // 状态
  const currentStock = ref<string | null>(null)
  const stockName = ref('')
  const klineData = ref<FullKLineData | null>(null)
  const period = ref<KLinePeriod>('day')
  const loading = ref(false)
  const error = ref<string | null>(null)
  const searchResults = ref<StockInfo[]>([])

  // 计算属性
  const hasData = computed(() => klineData.value !== null)
  
  const closePrices = computed(() => 
    klineData.value?.close ?? []
  )
  
  const highPrices = computed(() => 
    klineData.value?.high ?? []
  )
  
  const lowPrices = computed(() => 
    klineData.value?.low ?? []
  )
  
  const volumeData = computed(() => 
    klineData.value?.volume ?? []
  )
  
  const dates = computed(() => 
    klineData.value?.dates ?? []
  )

  // 操作
  async function search(keyword: string) {
    loading.value = true
    error.value = null
    
    try {
      const results = await searchStock(keyword)
      searchResults.value = results
      return results
    } catch {
      error.value = '搜索失败'
      return []
    } finally {
      loading.value = false
    }
  }

  async function loadKLine(code: string, newPeriod?: KLinePeriod) {
    loading.value = true
    error.value = null
    
    try {
      const p = newPeriod ?? period.value
      const data = await getKLineData(code, p, 500)
      
      if (data) {
        currentStock.value = code
        stockName.value = data.name
        klineData.value = data
        period.value = p
      } else {
        error.value = '获取数据失败'
      }
    } catch {
      error.value = '获取数据失败'
    } finally {
      loading.value = false
    }
  }

  async function changePeriod(newPeriod: KLinePeriod) {
    if (currentStock.value) {
      await loadKLine(currentStock.value, newPeriod)
    }
  }

  function clear() {
    currentStock.value = null
    stockName.value = ''
    klineData.value = null
    error.value = null
  }

  return {
    // 状态
    currentStock,
    stockName,
    klineData,
    period,
    loading,
    error,
    searchResults,
    
    // 计算属性
    hasData,
    closePrices,
    highPrices,
    lowPrices,
    volumeData,
    dates,
    
    // 操作
    search,
    loadKLine,
    changePeriod,
    clear,
  }
})

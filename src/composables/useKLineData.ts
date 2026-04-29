/**
 * K线数据组合式函数
 */
import { computed } from 'vue'
import { useStockStore } from '@/stores'
import type { KLinePeriod } from '@/types'

export function useKLineData() {
  const store = useStockStore()

  // 计算属性
  const data = computed(() => store.klineData)
  const loading = computed(() => store.loading)
  const error = computed(() => store.error)
  const period = computed(() => store.period)
  const hasData = computed(() => store.hasData)

  // 价格数组
  const close = computed(() => store.closePrices)
  const high = computed(() => store.highPrices)
  const low = computed(() => store.lowPrices)
  const open = computed(() => store.klineData?.open ?? [])
  const volume = computed(() => store.volumeData)
  const dates = computed(() => store.dates)

  // 最新数据
  const latestPrice = computed(() => {
    const prices = close.value
    return prices.length > 0 ? prices[prices.length - 1] : null
  })

  const latestChange = computed(() => {
    const prices = close.value
    if (prices.length < 2) return null
    const change = prices[prices.length - 1] - prices[prices.length - 2]
    return {
      value: change,
      percent: ((change / prices[prices.length - 2]) * 100).toFixed(2),
    }
  })

  // 操作
  async function load(code: string, p?: KLinePeriod) {
    await store.loadKLine(code, p)
  }

  async function changePeriod(p: KLinePeriod) {
    await store.changePeriod(p)
  }

  function clear() {
    store.clear()
  }

  return {
    data,
    loading,
    error,
    period,
    hasData,
    close,
    high,
    low,
    open,
    volume,
    dates,
    latestPrice,
    latestChange,
    load,
    changePeriod,
    clear,
  }
}
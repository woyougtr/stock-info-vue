/**
 * 技术指标组合式函数
 */
import { computed } from 'vue'
import { calculateAllIndicators } from '@/modules/indicators'
import { useStockStore } from '@/stores'
import type { AllIndicators } from '@/types'

export function useIndicators() {
  const store = useStockStore()

  // 计算所有指标
  const indicators = computed<AllIndicators | null>(() => {
    if (!store.klineData) return null
    return calculateAllIndicators({
      close: store.closePrices,
      high: store.highPrices,
      low: store.lowPrices,
      open: store.klineData.open,
      volume: store.volumeData,
      dates: store.dates,
      amount: store.klineData.amount,
    })
  })

  // MA 指标
  const ma5 = computed(() => indicators.value?.ma5 ?? [])
  const ma10 = computed(() => indicators.value?.ma10 ?? [])
  const ma20 = computed(() => indicators.value?.ma20 ?? [])
  const ma60 = computed(() => indicators.value?.ma60 ?? [])

  // MACD
  const macd = computed(() => indicators.value?.macd ?? { dif: [], dea: [], macd: [] })

  // KDJ
  const kdj = computed(() => indicators.value?.kdj ?? { k: [], d: [], j: [] })

  // RSI
  const rsi = computed(() => indicators.value?.rsi ?? [])

  // 布林带
  const boll = computed(() => indicators.value?.boll ?? { upper: [], mid: [], lower: [] })

  // 均量
  const maVolume5 = computed(() => indicators.value?.maVolume5 ?? [])
  const maVolume20 = computed(() => indicators.value?.maVolume20 ?? [])

  // 最新值
  const latestMA5 = computed(() => {
    const arr = ma5.value
    const last = arr[arr.length - 1]
    return last !== null ? last : null
  })

  const latestRSI = computed(() => {
    const arr = rsi.value
    const last = arr[arr.length - 1]
    return last !== null ? last : null
  })

  return {
    indicators,
    ma5,
    ma10,
    ma20,
    ma60,
    macd,
    kdj,
    rsi,
    boll,
    maVolume5,
    maVolume20,
    latestMA5,
    latestRSI,
  }
}
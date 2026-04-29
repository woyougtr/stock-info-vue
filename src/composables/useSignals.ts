/**
 * 策略信号组合式函数
 */
import { computed, ref } from 'vue'
import { analyze, getAllSignals } from '@/modules/strategies'
import { useStockStore } from '@/stores'
import type { AnalysisResult, Signal, SignalTerm } from '@/types'

export function useSignals() {
  const store = useStockStore()
  const termFilter = ref<SignalTerm | 'all'>('all')

  // 是否有数据
  const hasData = computed(() => store.hasData)

  // 完整分析结果
  const analysis = computed<AnalysisResult | null>(() => {
    if (!store.klineData) return null
    return analyze(store.klineData)
  })

  // 所有信号
  const allSignals = computed<Signal[]>(() => {
    if (!store.klineData) return []
    return getAllSignals(store.klineData)
  })

  // 筛选后的信号
  const filteredSignals = computed<Signal[]>(() => {
    if (termFilter.value === 'all') return allSignals.value
    return allSignals.value.filter((s) => s.term === termFilter.value)
  })

  // 按类型分组
  const buySignals = computed(() => 
    filteredSignals.value.filter((s) => s.type === 'buy' || s.type === 'golden')
  )

  const sellSignals = computed(() => 
    filteredSignals.value.filter((s) => s.type === 'sell' || s.type === 'death')
  )

  const alertSignals = computed(() => 
    filteredSignals.value.filter((s) => s.type === 'alert')
  )

  // 趋势分析
  const trend = computed(() => analysis.value?.trend ?? null)

  // 支撑压力位
  const levels = computed(() => analysis.value?.levels ?? null)

  // 风险提示
  const risk = computed(() => analysis.value?.risk ?? null)

  // 最新信号
  const latestSignals = computed(() => {
    return filteredSignals.value.slice(-5)
  })

  // 设置筛选
  function setFilter(term: SignalTerm | 'all') {
    termFilter.value = term
  }

  return {
    analysis,
    allSignals,
    filteredSignals,
    buySignals,
    sellSignals,
    alertSignals,
    trend,
    levels,
    risk,
    latestSignals,
    termFilter,
    hasData,
    setFilter,
  }
}
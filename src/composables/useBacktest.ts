/**
 * 回测组合式函数
 */
import { computed } from 'vue'
import { useBacktestStore } from '@/stores'
import { useStockStore } from '@/stores'

export function useBacktest() {
  const backtestStore = useBacktestStore()
  const stockStore = useStockStore()

  // 状态
  const config = computed(() => backtestStore.config)
  const result = computed(() => backtestStore.result)
  const running = computed(() => backtestStore.running)
  const error = computed(() => backtestStore.error)
  const strategyFilter = computed(() => backtestStore.strategyFilter)

  // 统计数据
  const stats = computed(() => result.value?.stats ?? null)

  // 交易记录
  const trades = computed(() => result.value?.trades ?? [])

  // 最近交易
  const recentTrades = computed(() => trades.value.slice(-10))

  // 是否有结果
  const hasResult = computed(() => result.value !== null)

  // 是否可运行
  const canRun = computed(() => stockStore.hasData && !running.value)

  // 操作
  async function run() {
    if (!stockStore.klineData) return
    await backtestStore.run(stockStore.klineData)
  }

  function updateConfig(newConfig: Partial<typeof config.value>) {
    backtestStore.updateConfig(newConfig)
  }

  function setStrategyFilter(filter: 'all' | 'short' | 'mid' | 'long') {
    backtestStore.strategyFilter = filter
  }

  function clear() {
    backtestStore.clear()
  }

  return {
    config,
    result,
    running,
    error,
    strategyFilter,
    stats,
    trades,
    recentTrades,
    canRun,
    hasResult,
    run,
    updateConfig,
    setStrategyFilter,
    clear,
  }
}
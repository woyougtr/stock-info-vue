/**
 * 回测状态管理
 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { runBacktest } from '@/modules/backtest'
import { getAllSignals } from '@/modules/strategies'
import type { BacktestConfig, BacktestResult, Signal, FullKLineData } from '@/types'

const defaultConfig: BacktestConfig = {
  initialCapital: 100000,
  commission: 0.0003,
  stampDuty: 0.001,
  slippage: 0.001,
}

export const useBacktestStore = defineStore('backtest', () => {
  // 状态
  const config = ref<BacktestConfig>({ ...defaultConfig })
  const result = ref<BacktestResult | null>(null)
  const running = ref(false)
  const error = ref<string | null>(null)
  const strategyFilter = ref<'all' | 'short' | 'mid' | 'long'>('all')

  // 计算属性
  const hasResult = computed(() => result.value !== null)
  
  const stats = computed(() => result.value?.stats ?? null)
  
  const trades = computed(() => result.value?.trades ?? [])

  // 操作
  function updateConfig(newConfig: Partial<BacktestConfig>) {
    config.value = { ...config.value, ...newConfig }
  }

  function resetConfig() {
    config.value = { ...defaultConfig }
  }

  async function run(klineData: FullKLineData) {
    running.value = true
    error.value = null
    
    try {
      // 获取信号
      let signals: Signal[] = getAllSignals(klineData)
      
      // 筛选策略
      if (strategyFilter.value !== 'all') {
        signals = signals.filter((s) => s.term === strategyFilter.value)
      }
      
      // 运行回测
      result.value = runBacktest(klineData, signals, config.value)
    } catch {
      error.value = '回测失败'
    } finally {
      running.value = false
    }
  }

  function clear() {
    result.value = null
    error.value = null
  }

  return {
    config,
    result,
    running,
    error,
    strategyFilter,
    hasResult,
    stats,
    trades,
    updateConfig,
    resetConfig,
    run,
    clear,
  }
})

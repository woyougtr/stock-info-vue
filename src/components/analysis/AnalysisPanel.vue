<template>
  <div class="analysis-panel">
    <h3>技术分析</h3>
    
    <div v-if="!hasData" class="placeholder">
      请先搜索并选择一只股票
    </div>
    
    <template v-else>
      <div class="section">
        <h4>趋势判断</h4>
        <div class="item">
          <span class="label">MA趋势:</span>
          <span :class="['value', trendClass]">{{ trendText }}</span>
        </div>
        <div class="item">
          <span class="label">MACD:</span>
          <span :class="['value', macdClass]">{{ macdText }}</span>
        </div>
        <div class="item">
          <span class="label">KDJ:</span>
          <span class="value">{{ kdjText }}</span>
        </div>
      </div>
      
      <div class="section">
        <h4>支撑压力位</h4>
        <div class="item">
          <span class="label">支撑位:</span>
          <span class="value">{{ support }}</span>
        </div>
        <div class="item">
          <span class="label">压力位:</span>
          <span class="value">{{ resistance }}</span>
        </div>
      </div>
      
      <div class="section">
        <h4>风险提示</h4>
        <div class="item">
          <span class="label">RSI:</span>
          <span :class="['value', rsiClass]">{{ rsiValue }} {{ rsiWarning }}</span>
        </div>
        <div class="item">
          <span class="label">布林带:</span>
          <span class="value">{{ bollText }}</span>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useSignals } from '@/composables'

const { analysis, hasData } = useSignals()

const trendText = computed(() => (analysis.value?.trend.ma ?? 0) > 0 ? '上涨' : '下跌')
const trendClass = computed(() => (analysis.value?.trend.ma ?? 0) > 0 ? 'up' : 'down')

const macdText = computed(() => (analysis.value?.trend.macd ?? 0) > 0 ? '多头' : '空头')
const macdClass = computed(() => (analysis.value?.trend.macd ?? 0) > 0 ? 'up' : 'down')

const kdjText = computed(() => analysis.value?.trend.kdj ?? '-')

const support = computed(() => analysis.value?.levels.support.toFixed(2) ?? '-')
const resistance = computed(() => analysis.value?.levels.resistance.toFixed(2) ?? '-')

const rsiValue = computed(() => analysis.value?.risk.rsi.toFixed(2) ?? '-')
const rsiWarning = computed(() => {
  const rsi = analysis.value?.risk.rsi ?? 50
  if (rsi > 70) return '(超买)'
  if (rsi < 30) return '(超卖)'
  return ''
})
const rsiClass = computed(() => {
  const rsi = analysis.value?.risk.rsi ?? 50
  if (rsi > 70) return 'down'
  if (rsi < 30) return 'up'
  return ''
})

const bollText = computed(() => analysis.value?.risk.boll ?? '-')
</script>

<style scoped>
.analysis-panel {
  background: #fff;
  border-radius: 8px;
  padding: 16px;
}

h3 {
  margin: 0 0 16px 0;
  font-size: 16px;
  color: #1e293b;
}

h4 {
  margin: 0 0 12px 0;
  font-size: 14px;
  color: #64748b;
}

.section {
  margin-bottom: 16px;
}

.section:last-child {
  margin-bottom: 0;
}

.item {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px solid #f1f5f9;
}

.label {
  color: #64748b;
  font-size: 14px;
}

.value {
  color: #1e293b;
  font-size: 14px;
  font-weight: 500;
}

.up {
  color: #ef4444;
}

.down {
  color: #10b981;
}

.placeholder {
  color: #94a3b8;
  text-align: center;
  padding: 20px;
}

:global(.dark) .analysis-panel {
  background: #1e293b;
}

:global(.dark) h3 {
  color: #f1f5f9;
}

:global(.dark) .item {
  border-color: #334155;
}

:global(.dark) .value {
  color: #f1f5f9;
}
</style>
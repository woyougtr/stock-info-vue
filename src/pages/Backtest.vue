<template>
  <MainLayout>
    <div class="backtest-page">
      <div class="config-panel">
        <h2>回测配置</h2>
        <div class="config-item">
          <label>初始资金</label>
          <input type="number" v-model.number="config.initialCapital" />
        </div>
        <div class="config-item">
          <label>手续费率</label>
          <input type="number" v-model.number="config.commission" step="0.0001" />
        </div>
        <div class="config-item">
          <label>策略筛选</label>
          <select v-model="strategyFilter">
            <option value="all">全部策略</option>
            <option value="short">短线策略</option>
            <option value="mid">中线策略</option>
            <option value="long">长线策略</option>
          </select>
        </div>
        <button class="run-btn" :disabled="!canRun" @click="run">
          {{ running ? '回测中...' : '开始回测' }}
        </button>
      </div>
      <BacktestResult />
    </div>
  </MainLayout>
</template>

<script setup lang="ts">
import MainLayout from '@/components/layout/MainLayout.vue'
import BacktestResult from '@/components/analysis/BacktestResult.vue'
import { useBacktest } from '@/composables'

const { config, strategyFilter, canRun, running, run } = useBacktest()
</script>

<style scoped>
.backtest-page {
  display: flex;
  gap: 16px;
}

.config-panel {
  width: 300px;
  background: #fff;
  border-radius: 8px;
  padding: 16px;
}

h2 {
  margin: 0 0 16px 0;
  font-size: 16px;
  color: #1e293b;
}

.config-item {
  margin-bottom: 16px;
}

label {
  display: block;
  font-size: 14px;
  color: #64748b;
  margin-bottom: 6px;
}

input, select {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 14px;
}

.run-btn {
  width: 100%;
  padding: 10px;
  background: #3b82f6;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}

.run-btn:disabled {
  background: #94a3b8;
  cursor: not-allowed;
}

:global(.dark) .config-panel {
  background: #1e293b;
}

:global(.dark) h2 {
  color: #f1f5f9;
}

:global(.dark) input, :global(.dark) select {
  background: #0f172a;
  border-color: #334155;
  color: #f1f5f9;
}
</style>
<template>
  <div class="backtest-result">
    <h3>回测结果</h3>
    
    <div v-if="!hasResult" class="placeholder">
      点击"开始回测"查看结果
    </div>
    
    <template v-else>
      <div class="stats">
        <div :class="['stat-item', returnClass]">
          <span class="label">总收益率</span>
          <span class="value">{{ stats?.totalReturn }}%</span>
        </div>
        <div class="stat-item">
          <span class="label">年化收益</span>
          <span class="value">{{ stats?.annualReturn }}%</span>
        </div>
        <div class="stat-item">
          <span class="label">最大回撤</span>
          <span class="value">{{ stats?.maxDrawdown }}%</span>
        </div>
        <div class="stat-item">
          <span class="label">胜率</span>
          <span class="value">{{ stats?.winRate }}%</span>
        </div>
        <div class="stat-item">
          <span class="label">盈亏比</span>
          <span class="value">{{ stats?.profitFactor }}</span>
        </div>
        <div class="stat-item">
          <span class="label">夏普比率</span>
          <span class="value">{{ stats?.sharpeRatio }}</span>
        </div>
        <div class="stat-item">
          <span class="label">交易次数</span>
          <span class="value">{{ stats?.totalTrades }}</span>
        </div>
      </div>
      
      <div class="trades">
        <h4>最近交易记录</h4>
        <table>
          <thead>
            <tr>
              <th>日期</th>
              <th>类型</th>
              <th>价格</th>
              <th>数量</th>
              <th>策略</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="trade in recentTrades" :key="trade.index" :class="trade.type">
              <td>{{ getDate(trade.index) }}</td>
              <td>{{ trade.type === 'buy' ? '买入' : '卖出' }}</td>
              <td>{{ trade.price.toFixed(2) }}</td>
              <td>{{ trade.shares }}</td>
              <td>{{ trade.strategy || '-' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useBacktest } from '@/composables'
import { useStockStore } from '@/stores'

const { stats, recentTrades, hasResult } = useBacktest()
const stockStore = useStockStore()

const returnClass = computed(() => {
  const ret = stats.value?.totalReturn ?? 0
  return ret >= 0 ? 'profit' : 'loss'
})

function getDate(index: number): string {
  return stockStore.dates[index] ?? ''
}
</script>

<style scoped>
.backtest-result {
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
  margin: 16px 0 12px 0;
  font-size: 14px;
  color: #64748b;
}

.stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.stat-item {
  padding: 12px;
  background: #f8fafc;
  border-radius: 6px;
  text-align: center;
}

.stat-item.profit .value {
  color: #ef4444;
}

.stat-item.loss .value {
  color: #10b981;
}

.label {
  display: block;
  font-size: 12px;
  color: #64748b;
  margin-bottom: 4px;
}

.value {
  font-size: 18px;
  font-weight: 600;
  color: #1e293b;
}

.trades {
  margin-top: 16px;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th, td {
  padding: 8px 12px;
  text-align: left;
  border-bottom: 1px solid #e2e8f0;
}

th {
  font-size: 12px;
  color: #64748b;
}

td {
  font-size: 14px;
  color: #1e293b;
}

tr.buy td:first-child {
  color: #ef4444;
}

tr.sell td:first-child {
  color: #10b981;
}

.placeholder {
  color: #94a3b8;
  text-align: center;
  padding: 20px;
}

:global(.dark) .backtest-result {
  background: #1e293b;
}

:global(.dark) h3 {
  color: #f1f5f9;
}

:global(.dark) .stat-item {
  background: #0f172a;
}

:global(.dark) .value {
  color: #f1f5f9;
}

:global(.dark) th, :global(.dark) td {
  border-color: #334155;
}

:global(.dark) td {
  color: #f1f5f9;
}
</style>
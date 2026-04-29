<template>
  <div class="chart-panel">
    <div class="chart-section">
      <KLineChart />
    </div>
    <div class="indicator-charts">
      <div class="indicator-item">
        <div class="label">MACD</div>
        <MACDChart />
      </div>
      <div class="indicator-item">
        <div class="label">KDJ</div>
        <KDJChart />
      </div>
      <div class="indicator-item">
        <div class="label">RSI</div>
        <RSIChart />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import KLineChart from './KLineChart.vue'
import MACDChart from './MACDChart.vue'
import KDJChart from './KDJChart.vue'
import RSIChart from './RSIChart.vue'
</script>

<style scoped>
.chart-panel {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.chart-section {
  background: #fff;
  border-radius: 8px;
  padding: 16px;
}

.indicator-charts {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.indicator-item {
  background: #fff;
  border-radius: 8px;
  padding: 8px 16px;
}

.label {
  font-size: 12px;
  color: #64748b;
  margin-bottom: 4px;
}

:global(.dark) .chart-section,
:global(.dark) .indicator-item {
  background: #1e293b;
}
</style>
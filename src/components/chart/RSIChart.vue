<template>
  <div class="rsi-chart" ref="chartRef"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'
import { useStockStore } from '@/stores'
import { useIndicators } from '@/composables'

const chartRef = ref<HTMLElement>()
const stockStore = useStockStore()
const { rsi } = useIndicators()

let chart: echarts.ECharts | null = null

function initChart() {
  if (!chartRef.value) return
  chart = echarts.init(chartRef.value)
}

function updateChart() {
  if (!chart || !stockStore.klineData) return
  
  const { dates } = stockStore
  
  const option: echarts.EChartsOption = {
    animation: false,
    grid: { left: '10%', right: '8%', top: '10%', bottom: '20%' },
    xAxis: {
      type: 'category',
      data: dates,
      boundaryGap: false,
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { show: false },
    },
    yAxis: {
      min: 0,
      max: 100,
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#64748b' },
      splitLine: { lineStyle: { color: '#f1f5f9' } },
    },
    series: [
      {
        name: 'RSI',
        type: 'line',
        data: rsi.value,
        lineStyle: { width: 1 },
        itemStyle: { color: '#8b5cf6' },
        symbol: 'none',
      },
    ],
  }
  
  chart.setOption(option)
}

function resizeChart() {
  chart?.resize()
}

watch(() => stockStore.klineData, updateChart, { deep: true })

onMounted(() => {
  initChart()
  window.addEventListener('resize', resizeChart)
})

onUnmounted(() => {
  chart?.dispose()
  window.removeEventListener('resize', resizeChart)
})
</script>

<style scoped>
.rsi-chart {
  width: 100%;
  height: 120px;
  background: #fff;
  border-radius: 8px;
}

:global(.dark) .rsi-chart {
  background: #1e293b;
}
</style>
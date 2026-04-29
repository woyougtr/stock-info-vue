<template>
  <div class="kline-chart" ref="chartRef"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'
import { useStockStore } from '@/stores'
import { useIndicators } from '@/composables'

const chartRef = ref<HTMLElement>()
const stockStore = useStockStore()
const { ma5, ma10, ma20 } = useIndicators()

let chart: echarts.ECharts | null = null

function initChart() {
  if (!chartRef.value) return
  chart = echarts.init(chartRef.value)
}

function updateChart() {
  if (!chart || !stockStore.klineData) return
  
  const { dates } = stockStore
  const open = stockStore.klineData.open
  const close = stockStore.closePrices
  const high = stockStore.highPrices
  const low = stockStore.lowPrices
  const volume = stockStore.volumeData
  
  // K线数据
  const klineData = close.map((_, i) => [open[i], close[i], low[i], high[i]])
  
  // 成交量数据
  const volumeData = volume.map((v, i) => [i, v, close[i] >= open[i] ? 1 : -1])
  
  const option: echarts.EChartsOption = {
    animation: false,
    legend: {
      data: ['K线', 'MA5', 'MA10', 'MA20'],
      top: 10,
      textStyle: { color: '#64748b' },
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'cross' },
    },
    axisPointer: {
      link: [{ xAxisIndex: 'all' }],
    },
    grid: [
      { left: '10%', right: '8%', top: '10%', height: '50%' },
      { left: '10%', right: '8%', top: '70%', height: '15%' },
    ],
    xAxis: [
      {
        type: 'category',
        data: dates,
        boundaryGap: false,
        axisLine: { lineStyle: { color: '#e2e8f0' } },
        axisLabel: { color: '#64748b' },
      },
      {
        type: 'category',
        gridIndex: 1,
        data: dates,
        boundaryGap: false,
        axisLine: { lineStyle: { color: '#e2e8f0' } },
        axisLabel: { show: false },
      },
    ],
    yAxis: [
      {
        scale: true,
        axisLine: { lineStyle: { color: '#e2e8f0' } },
        axisLabel: { color: '#64748b' },
        splitLine: { lineStyle: { color: '#f1f5f9' } },
      },
      {
        scale: true,
        gridIndex: 1,
        axisLine: { lineStyle: { color: '#e2e8f0' } },
        axisLabel: { show: false },
        splitLine: { show: false },
      },
    ],
    dataZoom: [
      { type: 'inside', xAxisIndex: [0, 1], start: 50, end: 100 },
    ],
    series: [
      {
        name: 'K线',
        type: 'candlestick',
        data: klineData,
        itemStyle: {
          color: '#ef4444',
          color0: '#10b981',
          borderColor: '#ef4444',
          borderColor0: '#10b981',
        },
      },
      {
        name: 'MA5',
        type: 'line',
        data: ma5.value,
        smooth: true,
        lineStyle: { width: 1 },
        itemStyle: { color: '#f59e0b' },
        symbol: 'none',
      },
      {
        name: 'MA10',
        type: 'line',
        data: ma10.value,
        smooth: true,
        lineStyle: { width: 1 },
        itemStyle: { color: '#3b82f6' },
        symbol: 'none',
      },
      {
        name: 'MA20',
        type: 'line',
        data: ma20.value,
        smooth: true,
        lineStyle: { width: 1 },
        itemStyle: { color: '#8b5cf6' },
        symbol: 'none',
      },
      {
        name: '成交量',
        type: 'bar',
        xAxisIndex: 1,
        yAxisIndex: 1,
        data: volumeData,
        itemStyle: {
          color: (params: any) => params.data[2] > 0 ? '#ef4444' : '#10b981',
        },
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
.kline-chart {
  width: 100%;
  height: 500px;
  background: #fff;
  border-radius: 8px;
}

:global(.dark) .kline-chart {
  background: #1e293b;
}
</style>
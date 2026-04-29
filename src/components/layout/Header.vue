<template>
  <header class="header">
    <div class="search-box">
      <input 
        v-model="keyword"
        type="text"
        placeholder="输入股票代码或名称（如：600519 或 茅台）"
        @keyup.enter="handleSearch"
      />
      <button @click="handleSearch">搜索</button>
    </div>
    
    <div class="stock-info" v-if="stockStore.hasData">
      <span class="name">{{ stockStore.stockName }}</span>
      <span class="code">{{ stockStore.currentStock }}</span>
      <span :class="['price', priceClass]">{{ latestPrice }}</span>
      <span :class="['change', priceClass]">{{ changeText }}</span>
    </div>
    <div class="stock-info" v-else>
      <span class="placeholder">请搜索股票</span>
    </div>
    
    <el-select 
      v-model="periodValue"
      size="small"
      @change="handlePeriodChange"
      style="width: 100px"
    >
      <el-option label="日线" value="day" />
      <el-option label="周线" value="week" />
      <el-option label="月线" value="month" />
    </el-select>
  </header>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useStockStore } from '@/stores'
import { searchStock } from '@/modules/data'
import type { KLinePeriod } from '@/types'

const stockStore = useStockStore()
const keyword = ref('')
const periodValue = computed({
  get: () => stockStore.period,
  set: () => {},
})

const latestPrice = computed(() => {
  const prices = stockStore.closePrices
  if (prices.length === 0) return null
  return prices[prices.length - 1].toFixed(2)
})

const priceClass = computed(() => {
  const changes = stockStore.klineData?.klines
  if (!changes || changes.length < 2) return ''
  const change = changes[changes.length - 1].close - changes[changes.length - 2].close
  return change >= 0 ? 'up' : 'down'
})

const changeText = computed(() => {
  const klines = stockStore.klineData?.klines
  if (!klines || klines.length < 2) return ''
  const last = klines[klines.length - 1]
  const prev = klines[klines.length - 2]
  const change = last.close - prev.close
  const percent = ((change / prev.close) * 100).toFixed(2)
  const sign = change >= 0 ? '+' : ''
  return `${sign}${change.toFixed(2)} (${sign}${percent}%)`
})

async function handleSearch() {
  const kw = keyword.value.trim()
  if (!kw) return
  
  console.log('搜索关键词:', kw)
  
  try {
    // 如果是纯数字，补全代码
    if (/^\d{6}$/.test(kw)) {
      const code = kw.startsWith('6') ? `sh${kw}` : `sz${kw}`
      console.log('直接加载:', code)
      await stockStore.loadKLine(code)
    } else {
      // 搜索
      console.log('搜索股票:', kw)
      const results = await searchStock(kw)
      console.log('搜索结果:', results)
      if (results.length > 0) {
        await stockStore.loadKLine(results[0].code)
      } else {
        alert('未找到相关股票')
      }
    }
  } catch (e) {
    console.error('搜索失败:', e)
    alert('搜索失败: ' + e)
  }
}

async function handlePeriodChange(val: KLinePeriod) {
  await stockStore.changePeriod(val)
}
</script>

<style scoped>
.header {
  background: #fff;
  padding: 12px 20px;
  display: flex;
  align-items: center;
  gap: 20px;
  border-bottom: 1px solid #e2e8f0;
}

.search-box {
  display: flex;
  gap: 8px;
}

.search-box input {
  width: 300px;
  padding: 8px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 14px;
}

.search-box input:focus {
  outline: none;
  border-color: #3b82f6;
}

.search-box button {
  padding: 8px 16px;
  background: #3b82f6;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}

.search-box button:hover {
  background: #2563eb;
}

.stock-info {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
}

.name {
  font-weight: 600;
  color: #1e293b;
}

.code {
  color: #64748b;
}

.price {
  font-weight: 600;
}

.change {
  color: #64748b;
}

.up {
  color: #ef4444;
}

.down {
  color: #10b981;
}

.placeholder {
  color: #94a3b8;
}

:global(.dark) .header {
  background: #1e293b;
  border-color: #334155;
}

:global(.dark) .search-box input {
  background: #0f172a;
  border-color: #334155;
  color: #f1f5f9;
}

:global(.dark) .name {
  color: #f1f5f9;
}

:global(.dark) .placeholder {
  color: #64748b;
}
</style>
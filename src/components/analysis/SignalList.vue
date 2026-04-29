<template>
  <div class="signal-list">
    <div class="header">
      <h3>策略信号</h3>
      <div class="filters">
        <button 
          v-for="f in filters" 
          :key="f.value"
          :class="['filter-btn', { active: termFilter === f.value }]"
          @click="setFilter(f.value as SignalTerm | 'all')"
        >
          {{ f.label }}
        </button>
      </div>
    </div>
    
    <div v-if="!hasData" class="placeholder">
      请先搜索并选择一只股票
    </div>
    
    <div v-else-if="filteredSignals.length === 0" class="placeholder">
      暂无信号
    </div>
    
    <div v-else class="signals">
      <div 
        v-for="signal in filteredSignals" 
        :key="`${signal.index}-${signal.strategy}`"
        :class="['signal-item', signal.type]"
      >
        <div class="signal-header">
          <span class="type">{{ typeText(signal.type) }}</span>
          <span class="strategy">{{ signal.strategy }}</span>
          <span :class="['term', signal.term]">{{ termText(signal.term) }}</span>
        </div>
        <div class="reason">{{ signal.reason }}</div>
        <div class="date">{{ getDate(signal.index) }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useSignals } from '@/composables'
import { useStockStore } from '@/stores'
import type { SignalType, SignalTerm } from '@/types'

const { filteredSignals, termFilter, setFilter, hasData } = useSignals()
const stockStore = useStockStore()

const filters = [
  { label: '全部', value: 'all' },
  { label: '短线', value: 'short' },
  { label: '中线', value: 'mid' },
  { label: '长线', value: 'long' },
]

function typeText(type: SignalType): string {
  const map: Record<SignalType, string> = {
    buy: '买入',
    sell: '卖出',
    golden: '金叉',
    death: '死叉',
    alert: '警示',
  }
  return map[type] ?? type
}

function termText(term: SignalTerm): string {
  const map: Record<SignalTerm, string> = {
    short: '短线',
    mid: '中线',
    long: '长线',
  }
  return map[term] ?? term
}

function getDate(index: number): string {
  return stockStore.dates[index] ?? ''
}
</script>

<style scoped>
.signal-list {
  background: #fff;
  border-radius: 8px;
  padding: 16px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

h3 {
  margin: 0;
  font-size: 16px;
  color: #1e293b;
}

.filters {
  display: flex;
  gap: 8px;
}

.filter-btn {
  padding: 6px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  background: #fff;
  color: #64748b;
  cursor: pointer;
  font-size: 12px;
}

.filter-btn.active {
  background: #3b82f6;
  border-color: #3b82f6;
  color: #fff;
}

.signals {
  max-height: 400px;
  overflow-y: auto;
}

.signal-item {
  padding: 12px;
  margin-bottom: 8px;
  border-radius: 6px;
  background: #f8fafc;
  border-left: 3px solid #64748b;
}

.signal-item.buy, .signal-item.golden {
  border-color: #ef4444;
}

.signal-item.sell, .signal-item.death {
  border-color: #10b981;
}

.signal-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.type {
  font-weight: 600;
  color: #1e293b;
}

.strategy {
  color: #64748b;
  font-size: 12px;
}

.term {
  padding: 2px 6px;
  border-radius: 3px;
  font-size: 11px;
  background: #e2e8f0;
  color: #64748b;
}

.term.short { background: #fef3c7; color: #92400e; }
.term.mid { background: #dbeafe; color: #1e40af; }
.term.long { background: #dcfce7; color: #166534; }

.reason {
  font-size: 13px;
  color: #475569;
  margin-bottom: 4px;
}

.date {
  font-size: 12px;
  color: #94a3b8;
}

.placeholder {
  color: #94a3b8;
  text-align: center;
  padding: 20px;
}

:global(.dark) .signal-list {
  background: #1e293b;
}

:global(.dark) h3 {
  color: #f1f5f9;
}

:global(.dark) .filter-btn {
  background: #334155;
  border-color: #475569;
  color: #94a3b8;
}

:global(.dark) .signal-item {
  background: #0f172a;
}

:global(.dark) .type {
  color: #f1f5f9;
}

:global(.dark) .reason {
  color: #94a3b8;
}
</style>
<template>
  <div class="watchlist-panel">
    <div class="header">
      <h3>自选股</h3>
      <button class="add-btn" @click="showModal = true">+ 添加</button>
    </div>
    
    <div v-if="!hasStocks" class="placeholder">
      暂无自选股
    </div>
    
    <div v-else class="stocks">
      <div 
        v-for="code in stocks" 
        :key="code"
        class="stock-item"
        @click="handleSelect(code)"
      >
        <span class="code">{{ code }}</span>
        <button class="remove-btn" @click.stop="remove(code)">×</button>
      </div>
    </div>
    
    <AddStockModal v-if="showModal" @close="showModal = false" @add="handleAdd" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useWatchlist } from '@/composables'
import { useStockStore } from '@/stores'
import AddStockModal from './AddStockModal.vue'

const { stocks, hasStocks, add, remove } = useWatchlist()
const stockStore = useStockStore()
const showModal = ref(false)

function handleSelect(code: string) {
  stockStore.loadKLine(code)
}

function handleAdd(code: string) {
  add(code)
  showModal.value = false
}
</script>

<style scoped>
.watchlist-panel {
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

.add-btn {
  padding: 6px 12px;
  background: #3b82f6;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}

.stocks {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.stock-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background: #f8fafc;
  border-radius: 6px;
  cursor: pointer;
}

.stock-item:hover {
  background: #f1f5f9;
}

.code {
  font-size: 14px;
  color: #1e293b;
}

.remove-btn {
  width: 20px;
  height: 20px;
  background: none;
  border: none;
  color: #94a3b8;
  cursor: pointer;
  font-size: 16px;
}

.remove-btn:hover {
  color: #ef4444;
}

.placeholder {
  color: #94a3b8;
  text-align: center;
  padding: 20px;
}

:global(.dark) .watchlist-panel {
  background: #1e293b;
}

:global(.dark) h3 {
  color: #f1f5f9;
}

:global(.dark) .stock-item {
  background: #0f172a;
}

:global(.dark) .stock-item:hover {
  background: #334155;
}

:global(.dark) .code {
  color: #f1f5f9;
}
</style>
<template>
  <div class="modal-overlay" @click="$emit('close')">
    <div class="modal" @click.stop>
      <div class="modal-header">
        <h3>添加自选股</h3>
        <button class="close-btn" @click="$emit('close')">×</button>
      </div>
      <div class="modal-body">
        <input 
          v-model="keyword"
          type="text"
          placeholder="输入股票代码或名称"
          @keyup.enter="handleSearch"
        />
        <button @click="handleSearch">搜索</button>
        
        <div v-if="results.length > 0" class="results">
          <div 
            v-for="item in results" 
            :key="item.code"
            class="result-item"
            @click="handleSelect(item.code)"
          >
            <span class="name">{{ item.name }}</span>
            <span class="code">{{ item.code }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { searchStock } from '@/modules/data'
import type { StockInfo } from '@/types'

const emit = defineEmits<{
  close: []
  add: [code: string]
}>()

const keyword = ref('')
const results = ref<StockInfo[]>([])

async function handleSearch() {
  const kw = keyword.value.trim()
  if (!kw) return
  results.value = await searchStock(kw)
}

function handleSelect(code: string) {
  emit('add', code)
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal {
  background: #fff;
  border-radius: 8px;
  width: 400px;
  max-height: 500px;
  overflow: hidden;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid #e2e8f0;
}

h3 {
  margin: 0;
  font-size: 16px;
  color: #1e293b;
}

.close-btn {
  width: 28px;
  height: 28px;
  background: none;
  border: none;
  font-size: 20px;
  color: #64748b;
  cursor: pointer;
}

.modal-body {
  padding: 16px;
}

.modal-body input {
  width: calc(100% - 70px);
  padding: 8px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  margin-right: 8px;
}

.modal-body button {
  padding: 8px 16px;
  background: #3b82f6;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.results {
  margin-top: 12px;
  max-height: 300px;
  overflow-y: auto;
}

.result-item {
  display: flex;
  justify-content: space-between;
  padding: 10px 12px;
  border-radius: 6px;
  cursor: pointer;
}

.result-item:hover {
  background: #f1f5f9;
}

.name {
  color: #1e293b;
}

.code {
  color: #64748b;
}

:global(.dark) .modal {
  background: #1e293b;
}

:global(.dark) .modal-header {
  border-color: #334155;
}

:global(.dark) h3 {
  color: #f1f5f9;
}

:global(.dark) .modal-body input {
  background: #0f172a;
  border-color: #334155;
  color: #f1f5f9;
}

:global(.dark) .result-item:hover {
  background: #334155;
}

:global(.dark) .name {
  color: #f1f5f9;
}
</style>
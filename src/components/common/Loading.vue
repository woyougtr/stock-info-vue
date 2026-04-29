<template>
  <div v-if="loading" class="loading">
    <span class="spinner"></span>
    <span class="text">{{ text }}</span>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  loading: boolean
  text?: string
}>()
</script>

<style scoped>
.loading {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 20px;
}

.spinner {
  width: 20px;
  height: 20px;
  border: 2px solid #e2e8f0;
  border-top-color: #3b82f6;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.text {
  color: #64748b;
  font-size: 14px;
}

:global(.dark) .spinner {
  border-color: #334155;
  border-top-color: #60a5fa;
}

:global(.dark) .text {
  color: #94a3b8;
}
</style>
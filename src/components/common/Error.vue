<template>
  <div v-if="error" class="error">
    <span class="icon">⚠️</span>
    <span class="message">{{ error }}</span>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  error: string | null
}>()
</script>

<style scoped>
.error {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: #fef2f2;
  border-radius: 6px;
}

.icon {
  font-size: 18px;
}

.message {
  color: #dc2626;
  font-size: 14px;
}

:global(.dark) .error {
  background: #450a0a;
}

:global(.dark) .message {
  color: #fca5a5;
}
</style>
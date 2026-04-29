<template>
  <MainLayout>
    <div class="analysis-page">
      <ChartPanel />
      <AnalysisPanel />
    </div>
  </MainLayout>
</template>

<script setup lang="ts">
import MainLayout from '@/components/layout/MainLayout.vue'
import ChartPanel from '@/components/chart/ChartPanel.vue'
import AnalysisPanel from '@/components/analysis/AnalysisPanel.vue'
</script>

<style scoped>
.analysis-page {
  display: flex;
  gap: 16px;
}

.analysis-page > * {
  flex: 1;
}

@media (max-width: 1200px) {
  .analysis-page {
    flex-direction: column;
  }
}
</style>
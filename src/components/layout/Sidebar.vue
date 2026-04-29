<template>
  <aside class="sidebar">
    <div class="logo">
      <span class="logo-icon">📊</span>
      <span class="logo-text">股票分析</span>
    </div>
    
    <nav class="nav">
      <router-link 
        v-for="item in navItems" 
        :key="item.path"
        :to="item.path"
        class="nav-item"
      >
        <span class="icon">{{ item.icon }}</span>
        <span class="label">{{ item.label }}</span>
      </router-link>
    </nav>
    
    <div class="sidebar-footer">
      <button class="theme-btn" @click="toggleTheme">
        {{ isDark ? '☀️' : '🌙' }}
      </button>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { useAppStore } from '@/stores'
import { computed } from 'vue'

const appStore = useAppStore()
const isDark = computed(() => appStore.isDark)

const navItems = [
  { path: '/analysis', icon: '📈', label: '技术分析' },
  { path: '/strategy', icon: '🤖', label: '策略信号' },
  { path: '/backtest', icon: '📋', label: '策略回测' },
  { path: '/watchlist', icon: '⭐', label: '自选股' },
]

function toggleTheme() {
  appStore.toggleTheme()
}
</script>

<style scoped>
.sidebar {
  width: 200px;
  background: #fff;
  border-right: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.05);
}

.logo {
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
  border-bottom: 1px solid #e2e8f0;
}

.logo-icon {
  font-size: 24px;
}

.logo-text {
  font-size: 18px;
  font-weight: 600;
  color: #3b82f6;
}

.nav {
  flex: 1;
  padding: 16px 0;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 20px;
  color: #64748b;
  text-decoration: none;
  transition: all 0.2s;
}

.nav-item:hover {
  background: #f1f5f9;
  color: #1e293b;
}

.nav-item.router-link-active {
  background: #eff6ff;
  color: #3b82f6;
  border-right: 3px solid #3b82f6;
}

.icon {
  font-size: 18px;
}

.label {
  font-size: 14px;
}

.sidebar-footer {
  padding: 16px;
  border-top: 1px solid #e2e8f0;
}

.theme-btn {
  width: 100%;
  padding: 10px;
  border: none;
  border-radius: 8px;
  background: #f1f5f9;
  cursor: pointer;
  font-size: 18px;
  transition: background 0.2s;
}

.theme-btn:hover {
  background: #e2e8f0;
}

:global(.dark) .sidebar {
  background: #1e293b;
  border-color: #334155;
}

:global(.dark) .logo {
  border-color: #334155;
}

:global(.dark) .nav-item {
  color: #94a3b8;
}

:global(.dark) .nav-item:hover {
  background: #334155;
  color: #f1f5f9;
}

:global(.dark) .nav-item.router-link-active {
  background: #1e3a5f;
  color: #60a5fa;
  border-color: #3b82f6;
}

:global(.dark) .sidebar-footer {
  border-color: #334155;
}

:global(.dark) .theme-btn {
  background: #334155;
}

:global(.dark) .theme-btn:hover {
  background: #475569;
}
</style>

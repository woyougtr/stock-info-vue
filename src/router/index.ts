import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/analysis',
  },
  {
    path: '/analysis',
    name: 'Analysis',
    component: () => import('@/pages/Analysis.vue'),
    meta: { title: '技术分析' },
  },
  {
    path: '/strategy',
    name: 'Strategy',
    component: () => import('@/pages/Strategy.vue'),
    meta: { title: '策略信号' },
  },
  {
    path: '/backtest',
    name: 'Backtest',
    component: () => import('@/pages/Backtest.vue'),
    meta: { title: '策略回测' },
  },
  {
    path: '/watchlist',
    name: 'Watchlist',
    component: () => import('@/pages/Watchlist.vue'),
    meta: { title: '自选股' },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, _from, next) => {
  document.title = `${to.meta.title || '股票分析'} - A股分析策略系统`
  next()
})

export default router

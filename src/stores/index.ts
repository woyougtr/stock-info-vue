/**
 * Pinia Stores 统一导出
 */
import { createPinia } from 'pinia'

const pinia = createPinia()

export { useStockStore } from './stock'
export { useWatchlistStore } from './watchlist'
export { useBacktestStore } from './backtest'
export { useAppStore } from './app'

export default pinia

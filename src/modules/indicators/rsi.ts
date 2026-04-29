/**
 * 计算 RSI 指标
 */
import type { RSIResult } from '@/types'

/**
 * 计算 RSI
 * @param closeData 收盘价数据
 * @param period 周期 (默认 14)
 * @returns RSI 数组
 */
export function calculateRSI(closeData: number[], period = 14): RSIResult {
  const result: (number | null)[] = []
  const gains: number[] = []
  const losses: number[] = []
  
  // 计算涨跌
  for (let i = 1; i < closeData.length; i++) {
    const change = closeData[i] - closeData[i - 1]
    gains.push(change > 0 ? change : 0)
    losses.push(change < 0 ? Math.abs(change) : 0)
  }
  
  // 计算 RSI
  for (let i = 0; i < closeData.length; i++) {
    if (i < period) {
      result.push(null)
    } else {
      const avgGain = gains.slice(i - period, i).reduce((a, b) => a + b, 0) / period
      const avgLoss = losses.slice(i - period, i).reduce((a, b) => a + b, 0) / period
      
      if (avgLoss === 0) {
        result.push(100)
      } else {
        const rs = avgGain / avgLoss
        result.push(100 - (100 / (1 + rs)))
      }
    }
  }
  
  return result
}

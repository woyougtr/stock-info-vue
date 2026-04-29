/**
 * 计算布林带 BOLL
 */
import { calculateMA } from './ma'
import type { BOLLResult } from '@/types'

/**
 * 计算布林带
 * @param closeData 收盘价数据
 * @param period 周期 (默认 20)
 * @param multiplier 标准差倍数 (默认 2)
 * @returns BOLL 结果
 */
export function calculateBOLL(
  closeData: number[],
  period = 20,
  multiplier = 2
): BOLLResult {
  const mid = calculateMA(closeData, period)
  const upper: (number | null)[] = []
  const lower: (number | null)[] = []
  
  for (let i = 0; i < closeData.length; i++) {
    if (i < period - 1) {
      upper.push(null)
      lower.push(null)
    } else {
      const slice = closeData.slice(i - period + 1, i + 1)
      const mean = mid[i] as number
      const variance = slice.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / period
      const std = Math.sqrt(variance)
      
      upper.push(mean + multiplier * std)
      lower.push(mean - multiplier * std)
    }
  }
  
  return { upper, mid, lower }
}

/**
 * 计算 MACD 指标
 */
import { calculateEMA } from './ema'
import type { MACDResult } from '@/types'

/**
 * 计算 MACD
 * @param closeData 收盘价数据
 * @param fastPeriod 快线周期 (默认 12)
 * @param slowPeriod 慢线周期 (默认 26)
 * @param signalPeriod 信号线周期 (默认 9)
 * @returns MACD 结果
 */
export function calculateMACD(
  closeData: number[],
  fastPeriod = 12,
  slowPeriod = 26,
  signalPeriod = 9
): MACDResult {
  const emaFast = calculateEMA(closeData, fastPeriod)
  const emaSlow = calculateEMA(closeData, slowPeriod)
  
  // 计算 DIF
  const dif: (number | null)[] = emaFast.map((fast, i) => {
    if (fast === null || emaSlow[i] === null) return null
    return fast - emaSlow[i]
  })
  
  // 过滤 null 计算 DEA
  const difValues = dif.filter((v): v is number => v !== null)
  const deaValues = calculateEMA(difValues, signalPeriod)
  
  // 补齐 DEA 长度
  const dea: (number | null)[] = []
  let deaIndex = 0
  for (let i = 0; i < dif.length; i++) {
    if (dif[i] === null) {
      dea.push(null)
    } else {
      dea.push(deaValues[deaIndex] ?? null)
      deaIndex++
    }
  }
  
  // 计算 MACD 柱
  const macd: (number | null)[] = dif.map((d, i) => {
    if (d === null || dea[i] === null) return null
    return (d - dea[i]) * 2
  })
  
  return { dif, dea, macd }
}

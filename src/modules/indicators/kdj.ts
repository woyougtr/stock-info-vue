/**
 * 计算 KDJ 指标
 */
import type { KDJResult } from '@/types'

/**
 * 计算 KDJ
 * @param highData 最高价数据
 * @param lowData 最低价数据
 * @param closeData 收盘价数据
 * @param period 周期 (默认 9)
 * @param k1 K 平滑系数 (默认 3)
 * @param k2 D 平滑系数 (默认 3)
 * @returns KDJ 结果
 */
export function calculateKDJ(
  highData: number[],
  lowData: number[],
  closeData: number[],
  period = 9,
  k1 = 3,
  k2 = 3
): KDJResult {
  const rsv: (number | null)[] = []
  
  // 计算 RSV
  for (let i = 0; i < closeData.length; i++) {
    if (i < period - 1) {
      rsv.push(null)
    } else {
      const highN = Math.max(...highData.slice(i - period + 1, i + 1))
      const lowN = Math.min(...lowData.slice(i - period + 1, i + 1))
      const rsvValue = lowN === highN ? 50 : ((closeData[i] - lowN) / (highN - lowN)) * 100
      rsv.push(rsvValue)
    }
  }
  
  // 计算 K, D, J
  const k: (number | null)[] = []
  const d: (number | null)[] = []
  const j: (number | null)[] = []
  
  let prevK = 50
  let prevD = 50
  
  for (let i = 0; i < rsv.length; i++) {
    if (rsv[i] === null) {
      k.push(null)
      d.push(null)
      j.push(null)
    } else {
      const kValue = (prevK * (k1 - 1) + rsv[i]!) / k1
      const dValue = (prevD * (k2 - 1) + kValue) / k2
      const jValue = 3 * kValue - 2 * dValue
      
      k.push(kValue)
      d.push(dValue)
      j.push(jValue)
      
      prevK = kValue
      prevD = dValue
    }
  }
  
  return { k, d, j }
}

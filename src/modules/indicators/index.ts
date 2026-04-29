/**
 * 技术指标模块统一导出
 */
export { calculateMA } from './ma'
export { calculateEMA } from './ema'
export { calculateMACD } from './macd'
export { calculateKDJ } from './kdj'
export { calculateRSI } from './rsi'
export { calculateBOLL } from './boll'

// 便捷计算所有指标
import { calculateMA } from './ma'
import { calculateMACD } from './macd'
import { calculateKDJ } from './kdj'
import { calculateRSI } from './rsi'
import { calculateBOLL } from './boll'
import type { AllIndicators, KLineArrays } from '@/types'

/**
 * 计算所有常用指标
 */
export function calculateAllIndicators(data: KLineArrays): AllIndicators {
  const { close, high, low, volume } = data
  
  return {
    ma5: calculateMA(close, 5),
    ma10: calculateMA(close, 10),
    ma20: calculateMA(close, 20),
    ma60: calculateMA(close, 60),
    macd: calculateMACD(close),
    kdj: calculateKDJ(high, low, close),
    rsi: calculateRSI(close),
    boll: calculateBOLL(close),
    maVolume5: calculateMA(volume, 5),
    maVolume20: calculateMA(volume, 20),
  }
}

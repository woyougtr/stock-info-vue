/**
 * 中线策略 (持仓 1-4 周)
 */
import { calculateMA, calculateMACD, calculateBOLL } from '../indicators'
import type { Signal } from '@/types'

/**
 * 均线多头排列策略
 */
export function maBullish(close: number[]): Signal[] {
  const signals: Signal[] = []
  const ma5 = calculateMA(close, 5)
  const ma10 = calculateMA(close, 10)
  const ma20 = calculateMA(close, 20)
  
  for (let i = 20; i < close.length; i++) {
    if (ma5[i] === null || ma10[i] === null || ma20[i] === null) continue
    
    const isBullish = ma5[i]! > ma10[i]! && ma10[i]! > ma20[i]!
    const wasBullish = ma5[i - 1] !== null && ma10[i - 1] !== null && ma20[i - 1] !== null
      && ma5[i - 1]! > ma10[i - 1]! && ma10[i - 1]! > ma20[i - 1]!
    
    // 形成多头排列
    if (isBullish && !wasBullish) {
      signals.push({
        index: i,
        type: 'buy',
        strategy: '均线多头排列',
        reason: 'MA5 > MA10 > MA20，趋势向上',
        term: 'mid',
        confidence: 'medium',
      })
    }
    
    // 多头排列破坏
    if (!isBullish && wasBullish) {
      signals.push({
        index: i,
        type: 'sell',
        strategy: '均线多头破坏',
        reason: '均线多头排列被打破',
        term: 'mid',
        confidence: 'medium',
      })
    }
  }
  
  return signals
}

/**
 * MACD 中线策略
 */
export function macdMid(close: number[]): Signal[] {
  const signals: Signal[] = []
  const macd = calculateMACD(close)
  const { dif, dea, macd: macdLine } = macd
  
  for (let i = 1; i < macdLine.length; i++) {
    if (dif[i] === null || dea[i] === null) continue
    
    // MACD 金叉且在零轴上方
    if (dif[i - 1] !== null && dea[i - 1] !== null
      && dif[i - 1]! <= dea[i - 1]! && dif[i]! > dea[i]! && dif[i]! > 0) {
      signals.push({
        index: i,
        type: 'buy',
        strategy: 'MACD零上金叉',
        reason: 'DIF在零轴上方金叉DEA，强势信号',
        term: 'mid',
        confidence: 'high',
      })
    }
    
    // MACD 死叉且在零轴下方
    if (dif[i - 1] !== null && dea[i - 1] !== null
      && dif[i - 1]! >= dea[i - 1]! && dif[i]! < dea[i]! && dif[i]! < 0) {
      signals.push({
        index: i,
        type: 'sell',
        strategy: 'MACD零下死叉',
        reason: 'DIF在零轴下方死叉DEA，弱势信号',
        term: 'mid',
        confidence: 'high',
      })
    }
  }
  
  return signals
}

/**
 * 布林带中线策略
 */
export function bollMid(close: number[]): Signal[] {
  const signals: Signal[] = []
  const boll = calculateBOLL(close)
  const { upper, mid, lower } = boll
  
  for (let i = 20; i < close.length; i++) {
    if (upper[i] === null || lower[i] === null || mid[i] === null) continue
    
    const bandwidth = ((upper[i]! - lower[i]!) / mid[i]!) * 100
    const prevBandwidth = upper[i - 1] !== null && lower[i - 1] !== null && mid[i - 1] !== null
      ? ((upper[i - 1]! - lower[i - 1]!) / mid[i - 1]!) * 100
      : 0
    
    // 布林带收口后突破
    if (prevBandwidth < 10 && bandwidth > 12) {
      const direction = close[i] > mid[i]! ? 'buy' : 'sell'
      signals.push({
        index: i,
        type: direction,
        strategy: '布林带突破',
        reason: '布林带收口后向上突破',
        term: 'mid',
        confidence: 'medium',
      })
    }
    
    // 价格触及下轨反弹
    if (close[i - 1] <= lower[i - 1]! && close[i] > lower[i]!) {
      signals.push({
        index: i,
        type: 'buy',
        strategy: '布林下轨反弹',
        reason: '价格触及下轨后反弹',
        term: 'mid',
        confidence: 'medium',
      })
    }
  }
  
  return signals
}

/**
 * 获取所有中线信号
 */
export function getMidTermSignals(close: number[]): Signal[] {
  return [
    ...maBullish(close),
    ...macdMid(close),
    ...bollMid(close),
  ].sort((a, b) => a.index - b.index)
}
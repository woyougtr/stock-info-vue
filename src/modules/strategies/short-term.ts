/**
 * 短线策略 (持仓 1-5 天)
 */
import { calculateMA, calculateKDJ, calculateRSI } from '../indicators'
import type { Signal } from '@/types'

/**
 * KDJ 超卖反弹策略
 */
export function kdjOversold(
  high: number[],
  low: number[],
  close: number[]
): Signal[] {
  const signals: Signal[] = []
  const kdj = calculateKDJ(high, low, close)
  const { k, d, j } = kdj
  
  for (let i = 1; i < k.length; i++) {
    if (k[i] === null || d[i] === null || j[i] === null) continue
    
    // J 值小于 0，超卖严重
    if (j[i]! < 0 && j[i - 1] !== null && j[i - 1]! >= 0) {
      signals.push({
        index: i,
        type: 'buy',
        strategy: 'KDJ超卖反弹',
        reason: `J值=${j[i]!.toFixed(2)}，严重超卖`,
        term: 'short',
        confidence: j[i]! < -10 ? 'high' : 'medium',
      })
    }
    
    // J 值大于 100，超买严重
    if (j[i]! > 100 && j[i - 1] !== null && j[i - 1]! <= 100) {
      signals.push({
        index: i,
        type: 'sell',
        strategy: 'KDJ超买卖',
        reason: `J值=${j[i]!.toFixed(2)}，严重超买`,
        term: 'short',
        confidence: j[i]! > 110 ? 'high' : 'medium',
      })
    }
  }
  
  return signals
}

/**
 * 放量突破策略
 */
export function volumeBreakout(
  volume: number[],
  close: number[]
): Signal[] {
  const signals: Signal[] = []
  const maVolume5 = calculateMA(volume, 5)
  
  for (let i = 1; i < volume.length; i++) {
    if (maVolume5[i] === null) continue
    
    const volumeRatio = volume[i] / maVolume5[i]!
    const priceChange = ((close[i] - close[i - 1]) / close[i - 1]) * 100
    
    // 放量上涨
    if (volumeRatio > 2 && priceChange > 3) {
      signals.push({
        index: i,
        type: 'buy',
        strategy: '放量突破',
        reason: `量比${volumeRatio.toFixed(2)}，涨幅${priceChange.toFixed(2)}%`,
        term: 'short',
        confidence: volumeRatio > 3 ? 'high' : 'medium',
      })
    }
    
    // 放量下跌
    if (volumeRatio > 2 && priceChange < -3) {
      signals.push({
        index: i,
        type: 'sell',
        strategy: '放量下跌',
        reason: `量比${volumeRatio.toFixed(2)}，跌幅${Math.abs(priceChange).toFixed(2)}%`,
        term: 'short',
        confidence: volumeRatio > 3 ? 'high' : 'medium',
      })
    }
  }
  
  return signals
}

/**
 * RSI 短线策略
 */
export function rsiShort(close: number[]): Signal[] {
  const signals: Signal[] = []
  const rsi = calculateRSI(close)
  
  for (let i = 1; i < rsi.length; i++) {
    if (rsi[i] === null || rsi[i - 1] === null) continue
    
    // RSI 低于 20 超卖
    if (rsi[i - 1]! < 20 && rsi[i]! >= 20) {
      signals.push({
        index: i,
        type: 'buy',
        strategy: 'RSI超卖',
        reason: `RSI从${rsi[i - 1]!.toFixed(2)}回升至${rsi[i]!.toFixed(2)}`,
        term: 'short',
        confidence: rsi[i]! < 25 ? 'high' : 'medium',
      })
    }
    
    // RSI 高于 80 超买
    if (rsi[i - 1]! > 80 && rsi[i]! <= 80) {
      signals.push({
        index: i,
        type: 'sell',
        strategy: 'RSI超买',
        reason: `RSI从${rsi[i - 1]!.toFixed(2)}回落至${rsi[i]!.toFixed(2)}`,
        term: 'short',
        confidence: rsi[i]! > 75 ? 'high' : 'medium',
      })
    }
  }
  
  return signals
}

/**
 * 获取所有短线信号
 */
export function getShortTermSignals(
  high: number[],
  low: number[],
  close: number[],
  volume: number[]
): Signal[] {
  return [
    ...kdjOversold(high, low, close),
    ...volumeBreakout(volume, close),
    ...rsiShort(close),
  ].sort((a, b) => a.index - b.index)
}
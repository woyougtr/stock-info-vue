/**
 * 长线策略 (持仓 1-3 月)
 */
import { calculateMA } from '../indicators'
import type { Signal } from '@/types'

/**
 * 趋势跟踪策略
 */
export function trendFollow(close: number[]): Signal[] {
  const signals: Signal[] = []
  const ma20 = calculateMA(close, 20)
  const ma60 = calculateMA(close, 60)
  
  for (let i = 60; i < close.length; i++) {
    if (ma20[i] === null || ma60[i] === null) continue
    
    // 20 日均线金叉 60 日均线
    if (ma20[i - 1] !== null && ma60[i - 1] !== null
      && ma20[i - 1]! <= ma60[i - 1]! && ma20[i]! > ma60[i]!) {
      signals.push({
        index: i,
        type: 'buy',
        strategy: '趋势向上',
        reason: 'MA20金叉MA60，长期趋势转好',
        term: 'long',
        confidence: 'high',
      })
    }
    
    // 20 日均线死叉 60 日均线
    if (ma20[i - 1] !== null && ma60[i - 1] !== null
      && ma20[i - 1]! >= ma60[i - 1]! && ma20[i]! < ma60[i]!) {
      signals.push({
        index: i,
        type: 'sell',
        strategy: '趋势向下',
        reason: 'MA20死叉MA60，长期趋势转弱',
        term: 'long',
        confidence: 'high',
      })
    }
  }
  
  return signals
}

/**
 * 底部判断策略
 */
export function bottomDetect(close: number[], volume: number[]): Signal[] {
  const signals: Signal[] = []
  const ma60 = calculateMA(close, 60)
  const maVolume20 = calculateMA(volume, 20)
  
  for (let i = 60; i < close.length; i++) {
    if (ma60[i] === null || maVolume20[i] === null) continue
    
    // 价格低于 60 日均线 20% 以上
    const deviation = ((close[i] - ma60[i]!) / ma60[i]!) * 100
    
    if (deviation < -20) {
      // 成交量萎缩
      const volumeRatio = volume[i] / maVolume20[i]!
      
      if (volumeRatio < 0.5) {
        signals.push({
          index: i,
          type: 'buy',
          strategy: '底部特征',
          reason: `价格低于MA60 ${Math.abs(deviation).toFixed(1)}%，成交量萎缩`,
          term: 'long',
          confidence: deviation < -30 ? 'high' : 'medium',
        })
      }
    }
  }
  
  return signals
}

/**
 * 获取所有长线信号
 */
export function getLongTermSignals(close: number[], volume: number[]): Signal[] {
  return [
    ...trendFollow(close),
    ...bottomDetect(close, volume),
  ].sort((a, b) => a.index - b.index)
}
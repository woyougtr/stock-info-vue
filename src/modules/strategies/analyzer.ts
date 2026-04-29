/**
 * 策略分析引擎
 */
import { calculateAllIndicators } from '../indicators'
import { getShortTermSignals } from './short-term'
import { getMidTermSignals } from './mid-term'
import { getLongTermSignals } from './long-term'
import type {
  FullKLineData,
  AllIndicators,
  Signal,
  AnalysisResult,
  TrendAnalysis,
  SupportResistance,
  RiskWarning,
} from '@/types'

/**
 * 分析趋势
 */
function analyzeTrend(indicators: AllIndicators): TrendAnalysis {
  const { ma5, ma20, macd, kdj } = indicators
  const lastIdx = ma5.length - 1
  
  // MA 趋势
  const ma5Last = ma5[lastIdx] ?? 0
  const ma20Last = ma20[lastIdx] ?? 0
  const maTrend = ma5Last - ma20Last
  
  // MACD 多空
  const difLast = macd.dif[lastIdx] ?? 0
  
  // KDJ 状态
  const kLast = kdj.k[lastIdx] ?? 50
  const jLast = kdj.j[lastIdx] ?? 50
  let kdjStatus = '中性'
  if (jLast < 0) kdjStatus = '超卖'
  else if (jLast > 100) kdjStatus = '超买'
  else if (kLast < 20) kdjStatus = '偏弱'
  else if (kLast > 80) kdjStatus = '偏强'
  
  return {
    ma: maTrend,
    macd: difLast,
    kdj: kdjStatus,
  }
}

/**
 * 计算支撑压力位
 */
function calculateLevels(
  high: number[],
  low: number[],
  close: number[]
): SupportResistance {
  const period = 20
  const supports: number[] = []
  const resistances: number[] = []
  
  for (let i = period; i < low.length - period; i++) {
    const leftLows = low.slice(i - period, i)
    const rightLows = low.slice(i + 1, i + period + 1)
    const currentLow = low[i]
    
    // 支撑位
    if (leftLows.every((l) => l >= currentLow) && rightLows.every((l) => l >= currentLow)) {
      supports.push(currentLow)
    }
    
    const leftHighs = high.slice(i - period, i)
    const rightHighs = high.slice(i + 1, i + period + 1)
    const currentHigh = high[i]
    
    // 压力位
    if (leftHighs.every((h) => h <= currentHigh) && rightHighs.every((h) => h <= currentHigh)) {
      resistances.push(currentHigh)
    }
  }
  
  const lastClose = close[close.length - 1]
  
  // 找最近的支撑位
  const nearbySupports = supports.filter((s) => s < lastClose)
  const support = nearbySupports.length > 0
    ? Math.max(...nearbySupports)
    : Math.min(...low.slice(-20))
  
  // 找最近的压力位
  const nearbyResistances = resistances.filter((r) => r > lastClose)
  const resistance = nearbyResistances.length > 0
    ? Math.min(...nearbyResistances)
    : Math.max(...high.slice(-20))
  
  return { support, resistance }
}

/**
 * 分析风险
 */
function analyzeRisk(indicators: AllIndicators, close: number[]): RiskWarning {
  const { rsi, boll } = indicators
  const lastIdx = close.length - 1
  
  // RSI 值
  const rsiValue = rsi[lastIdx] ?? 50
  
  // 布林带状态
  const lastClose = close[lastIdx]
  const upper = boll.upper[lastIdx]
  const lower = boll.lower[lastIdx]
  
  let bollStatus = '正常'
  if (upper !== null && lastClose >= upper) {
    bollStatus = '触及上轨'
  } else if (lower !== null && lastClose <= lower) {
    bollStatus = '触及下轨'
  }
  
  return {
    rsi: rsiValue,
    boll: bollStatus,
  }
}

/**
 * 完整分析
 */
export function analyze(data: FullKLineData): AnalysisResult {
  const { high, low, close, volume } = data
  
  // 计算所有指标
  const indicators = calculateAllIndicators(data)
  
  // 获取所有信号
  const signals: Signal[] = [
    ...getShortTermSignals(high, low, close, volume),
    ...getMidTermSignals(close),
    ...getLongTermSignals(close, volume),
  ].sort((a, b) => a.index - b.index)
  
  return {
    trend: analyzeTrend(indicators),
    levels: calculateLevels(high, low, close),
    risk: analyzeRisk(indicators, close),
    signals,
  }
}

/**
 * 获取所有信号 (简化版)
 */
export function getAllSignals(data: FullKLineData): Signal[] {
  const { high, low, close, volume } = data
  
  return [
    ...getShortTermSignals(high, low, close, volume),
    ...getMidTermSignals(close),
    ...getLongTermSignals(close, volume),
  ].sort((a, b) => a.index - b.index)
}
/**
 * 技术指标类型
 */

/** 基础指标结果 (单线) */
export type IndicatorLine = (number | null)[]

/** MA 指标结果 */
export type MAResult = IndicatorLine

/** EMA 指标结果 */
export type EMAResult = IndicatorLine

/** MACD 指标结果 */
export interface MACDResult {
  /** DIF 线 */
  dif: IndicatorLine
  /** DEA 线 */
  dea: IndicatorLine
  /** MACD 柱 */
  macd: IndicatorLine
}

/** KDJ 指标结果 */
export interface KDJResult {
  /** K 值 */
  k: IndicatorLine
  /** D 值 */
  d: IndicatorLine
  /** J 值 */
  j: IndicatorLine
}

/** RSI 指标结果 */
export type RSIResult = IndicatorLine

/** 布林带指标结果 */
export interface BOLLResult {
  /** 上轨 */
  upper: IndicatorLine
  /** 中轨 */
  mid: IndicatorLine
  /** 下轨 */
  lower: IndicatorLine
}

/** 所有指标集合 */
export interface AllIndicators {
  /** 5日均线 */
  ma5: MAResult
  /** 10日均线 */
  ma10: MAResult
  /** 20日均线 */
  ma20: MAResult
  /** 60日均线 */
  ma60: MAResult
  /** MACD */
  macd: MACDResult
  /** KDJ */
  kdj: KDJResult
  /** RSI */
  rsi: RSIResult
  /** 布林带 */
  boll: BOLLResult
  /** 5日均量 */
  maVolume5: IndicatorLine
  /** 20日均量 */
  maVolume20: IndicatorLine
}

/** 指标计算参数 */
export interface IndicatorParams {
  /** MA 周期 */
  maPeriods?: number[]
  /** MACD 快线周期 */
  macdFast?: number
  /** MACD 慢线周期 */
  macdSlow?: number
  /** MACD 信号线周期 */
  macdSignal?: number
  /** KDJ 周期 */
  kdjPeriod?: number
  /** RSI 周期 */
  rsiPeriod?: number
  /** BOLL 周期 */
  bollPeriod?: number
  /** BOLL 标准差倍数 */
  bollMultiplier?: number
}

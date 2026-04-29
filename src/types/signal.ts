/**
 * 策略信号类型
 */

/** 信号类型 */
export type SignalType = 'buy' | 'sell' | 'golden' | 'death' | 'alert'

/** 信号周期 */
export type SignalTerm = 'short' | 'mid' | 'long'

/** 信号置信度 */
export type SignalConfidence = 'high' | 'medium' | 'low'

/** 交易信号 */
export interface Signal {
  /** K线索引 */
  index: number
  /** 信号类型 */
  type: SignalType
  /** 策略名称 */
  strategy: string
  /** 信号原因 */
  reason: string
  /** 信号周期 */
  term: SignalTerm
  /** 置信度 */
  confidence: SignalConfidence
  /** 日期 */
  date?: string
  /** 价格 */
  price?: number
}

/** 趋势分析结果 */
export interface TrendAnalysis {
  /** MA 趋势方向 (>0 上涨, <0 下跌) */
  ma: number
  /** MACD 多空 (>0 多头, <0 空头) */
  macd: number
  /** KDJ 状态描述 */
  kdj: string
}

/** 支撑压力位 */
export interface SupportResistance {
  /** 支撑位 */
  support: number
  /** 压力位 */
  resistance: number
}

/** 风险提示 */
export interface RiskWarning {
  /** RSI 值 */
  rsi: number
  /** 布林带状态 */
  boll: string
}

/** 完整分析结果 */
export interface AnalysisResult {
  /** 趋势分析 */
  trend: TrendAnalysis
  /** 支撑压力位 */
  levels: SupportResistance
  /** 风险提示 */
  risk: RiskWarning
  /** 所有信号 */
  signals: Signal[]
}

/** 策略配置 */
export interface StrategyConfig {
  /** 短线持仓天数 */
  shortTermDays: number
  /** 中线持仓天数 */
  midTermDays: number
  /** 长线持仓天数 */
  longTermDays: number
}

/** 单个策略函数 */
export type StrategyFunction = (
  data: {
    open: number[]
    high: number[]
    low: number[]
    close: number[]
    volume: number[]
  },
  indicators: Record<string, unknown>
) => Signal[]

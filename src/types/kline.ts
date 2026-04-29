/**
 * K线数据类型
 */

import type { StockCode } from './stock'

/** K线周期 */
export type KLinePeriod = 'day' | 'week' | 'month'

/** 单根K线数据 */
export interface KLine {
  /** 日期 */
  date: string
  /** 开盘价 */
  open: number
  /** 收盘价 */
  close: number
  /** 最高价 */
  high: number
  /** 最低价 */
  low: number
  /** 成交量 */
  volume: number
  /** 成交额 */
  amount: number
  /** 振幅 */
  amplitude?: number
  /** 涨跌幅 */
  changePercent?: number
  /** 涨跌额 */
  change?: number
  /** 换手率 */
  turnover?: number
}

/** K线数据集合 */
export interface KLineData {
  /** 股票代码 */
  code: StockCode
  /** 股票名称 */
  name: string
  /** 周期 */
  period: KLinePeriod
  /** K线数组 */
  klines: KLine[]
}

/** K线价格数组格式 (便于技术分析) */
export interface KLineArrays {
  /** 日期数组 */
  dates: string[]
  /** 开盘价数组 */
  open: number[]
  /** 收盘价数组 */
  close: number[]
  /** 最高价数组 */
  high: number[]
  /** 最低价数组 */
  low: number[]
  /** 成交量数组 */
  volume: number[]
  /** 成交额数组 */
  amount: number[]
}

/** 完整K线数据 (包含数组和原始数据) */
export interface FullKLineData extends KLineData, KLineArrays {}

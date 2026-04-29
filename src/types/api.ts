/**
 * API 响应类型
 */

import type { StockInfo, StockDetail } from './stock'
import type { KLine, KLinePeriod } from './kline'

/** 东方财富股票搜索响应 */
export interface EastMoneySearchResponse {
  Data?: Array<{
    Code: string
    Name: string
    Market: string
  }>
}

/** 东方财富 K线响应 */
export interface EastMoneyKLineResponse {
  data?: {
    name?: string
    klines?: string[]
  }
}

/** 东方财富股票详情响应 */
export interface EastMoneyStockResponse {
  data?: {
    f57: string   // 代码
    f58: string   // 名称
    f84: number   // 总股本
    f85: number   // 流通股本
    f116: number  // 总市值
    f117: number  // 流通市值
    f162: number  // 市盈率
    f167: number  // 市净率
    f92: number   // ROE
    f105: number  // 毛利率
    f173: number  // 净利率
  }
}

/** API 错误 */
export interface APIError {
  code: number
  message: string
}

/** 缓存数据 */
export interface CachedData<T> {
  data: T
  timestamp: number
  /** 缓存有效期 (毫秒) */
  ttl: number
}

/** API 配置 */
export interface APIConfig {
  /** 东方财富基础 URL */
  eastMoneyBase: string
  /** 缓存有效期 (毫秒) */
  cacheTTL: number
  /** 请求超时 (毫秒) */
  timeout: number
}

/** 搜索结果 */
export interface SearchResult {
  /** 股票信息 */
  stock: StockInfo
  /** 是否精确匹配 */
  exactMatch: boolean
}

/** K线请求参数 */
export interface KLineRequestParams {
  /** 股票代码 */
  code: string
  /** 周期 */
  period: KLinePeriod
  /** 数据条数 */
  count: number
}

/** 转换后的股票信息 */
export interface ParsedStockInfo extends StockInfo {
  /** 原始代码 (如: SH600519) */
  rawCode: string
}

/** 转换后的K线数据 */
export interface ParsedKLine extends KLine {
  /** 振幅 */
  amplitude: number
  /** 涨跌幅 */
  changePercent: number
  /** 涨跌额 */
  change: number
  /** 换手率 */
  turnover: number
}

/** 转换后的股票详情 */
export interface ParsedStockDetail extends StockDetail {
  /** 原始数据 */
  raw: EastMoneyStockResponse['data']
}
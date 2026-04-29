/**
 * 股票基础信息类型
 */

/** 股票代码格式 */
export type StockCode = string  // 如: sh600519, sz000001

/** 股票市场 */
export type StockMarket = 'sh' | 'sz' | 'hk' | 'us'

/** 股票基本信息 */
export interface StockInfo {
  /** 股票代码 (如: sh600519) */
  code: StockCode
  /** 股票名称 */
  name: string
  /** 市场 */
  market: StockMarket
}

/** 股票详细信息 */
export interface StockDetail extends StockInfo {
  /** 总市值 */
  totalMarketValue?: number
  /** 流通市值 */
  circulationMarketValue?: number
  /** 市盈率 */
  pe?: number
  /** 市净率 */
  pb?: number
  /** 总股本 */
  totalShare?: number
  /** 流通股本 */
  circulationShare?: number
  /** ROE */
  roe?: number
  /** 毛利率 */
  grossMargin?: number
  /** 净利率 */
  netProfitMargin?: number
}

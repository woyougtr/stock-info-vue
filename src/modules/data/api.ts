/**
 * API 配置
 */
import type { APIConfig } from '@/types'

export const apiConfig: APIConfig = {
  eastMoneyBase: 'https://quotes.sina.cn',
  cacheTTL: 60 * 1000,
  timeout: 15 * 1000,
}

/** 新浪财经 API URLs */
export const sinaUrls = {
  /** K线数据 */
  kline: (symbol: string, scale: number, count: number) =>
    `https://quotes.sina.cn/cn/api/json_v2.php/CN_MarketDataService.getKLineData?symbol=${symbol}&scale=${scale}&ma=no&datalen=${count}`,
  
  /** 股票搜索 */
  search: (keyword: string) =>
    `https://suggest3.sinajs.cn/suggest/search?query=${encodeURIComponent(keyword)}&limit=5`,
}

/** 东方财富 API URLs */
export const eastMoneyUrls = {
  /** 股票搜索 */
  search: (keyword: string) =>
    `https://searchapi.eastmoney.com/api/suggest/get?input=${encodeURIComponent(keyword)}&type=14&count=5`,
}
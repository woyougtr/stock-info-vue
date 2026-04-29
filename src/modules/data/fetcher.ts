/**
 * 股票数据获取
 */
import axios from 'axios'
import { eastMoneyUrls } from './api'
import type {
  FullKLineData,
  StockInfo,
  StockDetail,
  KLinePeriod,
  CachedData,
  KLine,
} from '@/types'

/** 缓存存储 */
const cache = new Map<string, CachedData<unknown>>()

/** 缓存有效期 */
const CACHE_TTL = 60 * 1000

/**
 * 获取缓存
 */
function getCache<T>(key: string): T | null {
  const cached = cache.get(key) as CachedData<T> | undefined
  if (cached && Date.now() - cached.timestamp < cached.ttl) {
    return cached.data
  }
  return null
}

/**
 * 设置缓存
 */
function setCache<T>(key: string, data: T, ttl = CACHE_TTL): void {
  cache.set(key, { data, timestamp: Date.now(), ttl })
}

/**
 * 周期映射到分钟
 */
const periodToMinutes: Record<KLinePeriod, number> = {
  day: 240,
  week: 1200,
  month: 4800,
}

/**
 * 搜索股票
 */
export async function searchStock(keyword: string): Promise<StockInfo[]> {
  try {
    const res = await axios.get(eastMoneyUrls.search(keyword), {
      timeout: 10000,
    })
    const data = res.data
    
    if (!data.QuotationCodeTable?.Data) return []
    
    return data.QuotationCodeTable.Data.map((item: { Code: string; Name: string; MarketType: string }) => ({
      code: item.MarketType === '1' ? `sh${item.Code}` : `sz${item.Code}`,
      name: item.Name,
      market: item.MarketType === '1' ? 'sh' : 'sz',
    }))
  } catch (e) {
    console.error('搜索股票失败:', e)
    return []
  }
}

/**
 * 获取 K 线数据 (使用新浪 API)
 */
export async function getKLineData(
  code: string,
  period: KLinePeriod = 'day',
  count = 500
): Promise<FullKLineData | null> {
  const cacheKey = `${code}_${period}_${count}`
  
  // 检查缓存
  const cached = getCache<FullKLineData>(cacheKey)
  if (cached) return cached
  
  try {
    // 转换代码格式: sh600519 -> sh600519
    const symbol = code.startsWith('sh') || code.startsWith('sz') ? code : 
                   code.startsWith('6') ? `sh${code}` : `sz${code}`
    
    const scale = periodToMinutes[period]
    const url = `https://quotes.sina.cn/cn/api/json_v2.php/CN_MarketDataService.getKLineData?symbol=${symbol}&scale=${scale}&ma=no&datalen=${count}`
    
    const res = await axios.get(url, { timeout: 15000 })
    const data = res.data
    
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error('数据格式错误')
    }
    
    // 解析 K 线数据
    const klines: KLine[] = data.map((item: any) => ({
      date: item.day,
      open: parseFloat(item.open),
      close: parseFloat(item.close),
      high: parseFloat(item.high),
      low: parseFloat(item.low),
      volume: parseInt(item.volume),
      amount: 0,
      amplitude: 0,
      changePercent: 0,
      change: 0,
      turnover: 0,
    }))
    
    const result: FullKLineData = {
      code,
      name: symbol,
      period,
      klines,
      dates: klines.map((k) => k.date),
      open: klines.map((k) => k.open),
      close: klines.map((k) => k.close),
      high: klines.map((k) => k.high),
      low: klines.map((k) => k.low),
      volume: klines.map((k) => k.volume),
      amount: klines.map((k) => k.amount),
    }
    
    // 缓存
    setCache(cacheKey, result)
    
    return result
  } catch (e) {
    console.error('获取 K 线数据失败:', e)
    return null
  }
}

/**
 * 获取股票详情
 */
export async function getStockDetail(code: string): Promise<StockDetail | null> {
  // 简化实现
  return {
    code,
    name: code,
    market: code.startsWith('sh') ? 'sh' : 'sz',
  }
}

/**
 * 清除缓存
 */
export function clearCache(): void {
  cache.clear()
}
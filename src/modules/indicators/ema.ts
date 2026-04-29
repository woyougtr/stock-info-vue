/**
 * 计算指数移动平均线 EMA
 * @param data 价格数据
 * @param period 周期
 * @returns EMA 数组
 */
export function calculateEMA(data: number[], period: number): (number | null)[] {
  const result: (number | null)[] = []
  const multiplier = 2 / (period + 1)
  
  // 第一个 EMA 值用 SMA
  let ema = data.slice(0, period).reduce((a, b) => a + b, 0) / period
  
  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) {
      result.push(null)
    } else if (i === period - 1) {
      result.push(ema)
    } else {
      ema = (data[i] - ema) * multiplier + ema
      result.push(ema)
    }
  }
  
  return result
}

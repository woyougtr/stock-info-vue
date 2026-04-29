/**
 * 计算简单移动平均线 MA
 * @param data 价格数据
 * @param period 周期
 * @returns MA 数组
 */
export function calculateMA(data: number[], period: number): (number | null)[] {
  const result: (number | null)[] = []
  
  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) {
      result.push(null)
    } else {
      const sum = data.slice(i - period + 1, i + 1).reduce((a, b) => a + b, 0)
      result.push(sum / period)
    }
  }
  
  return result
}

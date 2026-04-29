/**
 * 回测引擎
 */
import type {
  KLineArrays,
  Signal,
  BacktestConfig,
  BacktestResult,
  Trade,
  EquityPoint,
  BacktestStats,
} from '@/types'

/** 默认配置 */
const defaultConfig: BacktestConfig = {
  initialCapital: 100000,
  commission: 0.0003,
  stampDuty: 0.001,
  slippage: 0.001,
}

/**
 * 执行回测
 */
export function runBacktest(
  klineData: KLineArrays,
  signals: Signal[],
  config: Partial<BacktestConfig> = {}
): BacktestResult {
  const { close } = klineData
  const { initialCapital, commission, stampDuty, slippage } = { ...defaultConfig, ...config }
  
  // 初始化
  let capital = initialCapital
  let position = 0
  const trades: Trade[] = []
  const equityCurve: EquityPoint[] = []
  
  // 按时间排序信号
  const sortedSignals = [...signals].sort((a, b) => a.index - b.index)
  
  // 遍历每一天
  for (let i = 0; i < close.length; i++) {
    const price = close[i]
    
    // 检查是否有信号
    const daySignals = sortedSignals.filter((s) => s.index === i)
    
    for (const signal of daySignals) {
      if (signal.type === 'buy' && position === 0) {
        // 买入
        const buyPrice = price * (1 + slippage)
        const maxShares = Math.floor(capital / buyPrice / 100) * 100 // A股一手100股
        const commissionFee = maxShares * buyPrice * commission
        const cost = maxShares * buyPrice + commissionFee
        
        if (cost <= capital && maxShares > 0) {
          position = maxShares
          capital -= cost
          
          trades.push({
            type: 'buy',
            index: i,
            price: buyPrice,
            shares: maxShares,
            commission: commissionFee,
            capital: capital + position * price,
            reason: signal.reason,
            strategy: signal.strategy,
          })
        }
      } else if (signal.type === 'sell' && position > 0) {
        // 卖出
        const sellPrice = price * (1 - slippage)
        const revenue = position * sellPrice
        const commissionFee = revenue * commission
        const stampDutyFee = revenue * stampDuty
        const netRevenue = revenue - commissionFee - stampDutyFee
        
        const prevCapital = capital + position * price
        capital += netRevenue
        
        trades.push({
          type: 'sell',
          index: i,
          price: sellPrice,
          shares: position,
          commission: commissionFee,
          stampDuty: stampDutyFee,
          capital,
          profit: capital - prevCapital,
          reason: signal.reason,
          strategy: signal.strategy,
        })
        
        position = 0
      }
    }
    
    // 记录资金曲线
    equityCurve.push({
      index: i,
      capital: capital + position * price,
      position,
    })
  }
  
  // 计算统计
  const stats = calculateStats(trades, equityCurve, initialCapital, close)
  
  return { trades, equityCurve, stats }
}

/**
 * 计算回测统计
 */
function calculateStats(
  trades: Trade[],
  equityCurve: EquityPoint[],
  initialCapital: number,
  closeData: number[]
): BacktestStats {
  if (trades.length === 0) {
    return {
      totalReturn: 0,
      annualReturn: 0,
      maxDrawdown: 0,
      winRate: 0,
      profitFactor: 0,
      sharpeRatio: 0,
      totalTrades: 0,
      winCount: 0,
      lossCount: 0,
      avgWin: 0,
      avgLoss: 0,
    }
  }
  
  // 总收益率
  const finalEquity = equityCurve[equityCurve.length - 1].capital
  const totalReturn = ((finalEquity - initialCapital) / initialCapital) * 100
  
  // 年化收益率
  const tradingDays = closeData.length
  const years = tradingDays / 250
  const annualReturn = (Math.pow(finalEquity / initialCapital, 1 / years) - 1) * 100
  
  // 最大回撤
  let maxEquity = initialCapital
  let maxDrawdown = 0
  for (const eq of equityCurve) {
    if (eq.capital > maxEquity) maxEquity = eq.capital
    const drawdown = ((maxEquity - eq.capital) / maxEquity) * 100
    if (drawdown > maxDrawdown) maxDrawdown = drawdown
  }
  
  // 盈亏统计
  const sellTrades = trades.filter((t) => t.type === 'sell')
  const wins = sellTrades.filter((t) => (t.profit ?? 0) > 0)
  const losses = sellTrades.filter((t) => (t.profit ?? 0) <= 0)
  
  const winRate = sellTrades.length > 0 ? (wins.length / sellTrades.length) * 100 : 0
  
  const totalProfit = wins.reduce((sum, t) => sum + (t.profit ?? 0), 0)
  const totalLoss = Math.abs(losses.reduce((sum, t) => sum + (t.profit ?? 0), 0))
  const profitFactor = totalLoss > 0 ? totalProfit / totalLoss : totalProfit > 0 ? Infinity : 0
  
  // 夏普比率
  const returns: number[] = []
  for (let i = 1; i < equityCurve.length; i++) {
    returns.push((equityCurve[i].capital - equityCurve[i - 1].capital) / equityCurve[i - 1].capital)
  }
  const avgReturn = returns.reduce((a, b) => a + b, 0) / returns.length
  const stdReturn = Math.sqrt(returns.reduce((sum, r) => sum + Math.pow(r - avgReturn, 2), 0) / returns.length)
  const sharpeRatio = stdReturn > 0 ? (avgReturn / stdReturn) * Math.sqrt(250) : 0
  
  return {
    totalReturn: Number(totalReturn.toFixed(2)),
    annualReturn: Number(annualReturn.toFixed(2)),
    maxDrawdown: Number(maxDrawdown.toFixed(2)),
    winRate: Number(winRate.toFixed(2)),
    profitFactor: Number(profitFactor.toFixed(2)),
    sharpeRatio: Number(sharpeRatio.toFixed(2)),
    totalTrades: trades.length,
    winCount: wins.length,
    lossCount: losses.length,
    avgWin: wins.length > 0 ? Number((totalProfit / wins.length).toFixed(2)) : 0,
    avgLoss: losses.length > 0 ? Number((totalLoss / losses.length).toFixed(2)) : 0,
  }
}
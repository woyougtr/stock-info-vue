/**
 * 回测结果类型
 */

/** 回测配置 */
export interface BacktestConfig {
  /** 初始资金 */
  initialCapital: number
  /** 手续费率 */
  commission: number
  /** 印花税率 (仅卖出) */
  stampDuty: number
  /** 滑点 */
  slippage: number
}

/** 交易记录 */
export interface Trade {
  /** 交易类型 */
  type: 'buy' | 'sell'
  /** K线索引 */
  index: number
  /** 价格 */
  price: number
  /** 数量 (股) */
  shares: number
  /** 手续费 */
  commission: number
  /** 印花税 (仅卖出) */
  stampDuty?: number
  /** 交易后资金 */
  capital: number
  /** 盈亏 (仅卖出) */
  profit?: number
  /** 信号原因 */
  reason?: string
  /** 策略名称 */
  strategy?: string
  /** 日期 */
  date?: string
}

/** 资金曲线点 */
export interface EquityPoint {
  /** K线索引 */
  index: number
  /** 总资产 */
  capital: number
  /** 持仓数量 */
  position: number
  /** 日期 */
  date?: string
}

/** 回测统计数据 */
export interface BacktestStats {
  /** 总收益率 (%) */
  totalReturn: number
  /** 年化收益率 (%) */
  annualReturn: number
  /** 最大回撤 (%) */
  maxDrawdown: number
  /** 胜率 (%) */
  winRate: number
  /** 盈亏比 */
  profitFactor: number
  /** 夏普比率 */
  sharpeRatio: number
  /** 总交易次数 */
  totalTrades: number
  /** 盈利次数 */
  winCount: number
  /** 亏损次数 */
  lossCount: number
  /** 平均盈利 */
  avgWin: number
  /** 平均亏损 */
  avgLoss: number
}

/** 完整回测结果 */
export interface BacktestResult {
  /** 交易记录 */
  trades: Trade[]
  /** 资金曲线 */
  equityCurve: EquityPoint[]
  /** 统计数据 */
  stats: BacktestStats
}

/** 回测报告 */
export interface BacktestReport {
  /** 摘要 */
  summary: Record<string, string | number>
  /** 最近交易 */
  recentTrades: Trade[]
  /** 资金曲线 (采样) */
  sampledEquity: EquityPoint[]
}

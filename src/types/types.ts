export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Trade {
  id: string;
  symbol: string;
  type: 'buy' | 'sell';
  quantity: number;
  price: number;
  timestamp: Date;
  userId: string;
}

export interface Portfolio {
  id: string;
  userId: string;
  name: string;
  balance: number;
  trades: Trade[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface Position {
  id: number;
  positionProfit: number;
  taskId: number;
  positionOrderStatusId: number;
  positionStatusId: number;
  closePrice: number;
  maxPrice: number;
  exitPrice: number;
  currentPrice: number;
  trailing: boolean;
  cycle: number;
  guid: string;
  openingTime: string;
  closingTime: string;
  task: string;
}

export interface Instrument {
  id: number;
  name: string;
  shortName: string;
  conid: number;
  ibName: string;
  exchangeName: string;
  offsetMinutes: number;
  archived: boolean;
}

export interface Task {
  id: number;
  taskName: string;
  quantity: number;
  dailyProfit: number;
  totalProfit: number;
  totalMaxLoss: number;
  maxLossPerCycle: number;
  minProfitPerCycle: number;
  trailStart: number;
  currentCycle: number;
  totalCycles: number;
  closeEndOfTheDay: boolean;
  taskStatusId: number;
  positionTypeId: number;
  instrumentId: number;
  userId: number;
  entryStratgyId: number;
  isRowExpanded: boolean;
  buyOnCreation: boolean;
  positions: Position[];
  instrument: Instrument;
}

export interface AccountBalance {
  dailyPnL: number;
  weeklyPnl: number;
  accBalance: number;
}

export interface EsOperator {
  id: number;
  name: string;
  sign: string;
}

export interface EsExpression {
  id: number;
  operand1TypeId: number;
  indicator1Id: number;
  indicator1ShortName: string;
  timePeriod1: number;
  value1: number;
  operand2TypeId: number;
  indicator2Id: number;
  indicator2ShortName: string;
  timePeriod2: number;
  value2: number;
  esOperatorId: number;
  esOperator: EsOperator;
}

export interface EsRow {
  esExpressions: EsExpression[];
}

export interface Strategy {
  id: number;
  name: string;
  isDefault: boolean;
  esRows: EsRow[];
}
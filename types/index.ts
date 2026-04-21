export interface Coin {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  balance: number;
  value: number;
  color: string;
  icon: string;
}

export interface Transaction {
  id: string;
  type: 'send' | 'receive' | 'swap' | 'buy';
  coin: string;
  symbol: string;
  amount: number;
  value: number;
  date: string;
  address: string;
  status: 'completed' | 'pending' | 'failed';
  hash: string;
}

export interface ChartDataPoint {
  date: string;
  value: number;
}

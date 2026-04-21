'use client';

import { useState } from 'react';
import { TrendingUp, TrendingDown, Eye, EyeOff, ArrowUpRight, ArrowDownLeft, RefreshCw, ShoppingCart } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { coins, portfolioChartData, transactions } from '@/data/mockData';
import clsx from 'clsx';

const totalBalance = coins.reduce((sum, coin) => sum + coin.value, 0);

export default function Dashboard() {
  const [balanceVisible, setBalanceVisible] = useState(true);

  const recentTransactions = transactions.slice(0, 4);

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'receive': return <ArrowDownLeft className="w-4 h-4" />;
      case 'send': return <ArrowUpRight className="w-4 h-4" />;
      case 'swap': return <RefreshCw className="w-4 h-4" />;
      case 'buy': return <ShoppingCart className="w-4 h-4" />;
      default: return <ArrowUpRight className="w-4 h-4" />;
    }
  };

  const getTransactionColor = (type: string) => {
    switch (type) {
      case 'receive': return 'text-green-400 bg-green-400/10';
      case 'send': return 'text-red-400 bg-red-400/10';
      case 'swap': return 'text-blue-400 bg-blue-400/10';
      case 'buy': return 'text-purple-400 bg-purple-400/10';
      default: return 'text-slate-400 bg-slate-400/10';
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-slate-400 text-sm mt-1">Welcome back, John!</p>
        </div>
        <div className="text-right">
          <p className="text-slate-400 text-xs">Last updated</p>
          <p className="text-slate-300 text-sm">Just now</p>
        </div>
      </div>

      {/* Balance Card */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 shadow-xl shadow-blue-900/30">
        <div className="flex items-center justify-between mb-2">
          <p className="text-blue-200 text-sm font-medium">Total Portfolio Value</p>
          <button
            onClick={() => setBalanceVisible(!balanceVisible)}
            className="text-blue-200 hover:text-white transition-colors"
          >
            {balanceVisible ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
          </button>
        </div>
        <h2 className="text-4xl font-bold text-white mb-1">
          {balanceVisible ? `$${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '••••••••'}
        </h2>
        <div className="flex items-center gap-2 mt-2">
          <div className="flex items-center gap-1 text-green-300">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">+$3,241.50</span>
          </div>
          <span className="text-blue-300 text-sm">(+4.57% today)</span>
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-3 gap-3 mt-6">
          {[
            { label: 'Send', icon: ArrowUpRight },
            { label: 'Receive', icon: ArrowDownLeft },
            { label: 'Swap', icon: RefreshCw },
          ].map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.label}
                className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-all"
              >
                <Icon className="w-5 h-5 text-white" />
                <span className="text-white text-xs font-medium">{action.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Chart */}
      <div className="bg-slate-800 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-semibold">Portfolio Performance</h3>
          <div className="flex items-center gap-1 text-green-400">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">+76.4% all time</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={portfolioChartData}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#94a3b8', fontSize: 12 }}
            />
            <YAxis hide />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: '1px solid #334155',
                borderRadius: '8px',
                color: '#f8fafc',
              }}
              formatter={(value: number) => [`$${value.toLocaleString()}`, 'Value']}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#3b82f6"
              strokeWidth={2}
              fill="url(#colorValue)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Asset Overview */}
      <div className="bg-slate-800 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-semibold">My Assets</h3>
          <span className="text-blue-400 text-sm cursor-pointer hover:text-blue-300">View all</span>
        </div>
        <div className="space-y-3">
          {coins.slice(0, 4).map((coin) => (
            <div key={coin.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-700/50 transition-colors">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold"
                  style={{ backgroundColor: coin.color + '20', color: coin.color }}
                >
                  {coin.icon}
                </div>
                <div>
                  <p className="text-white font-medium text-sm">{coin.name}</p>
                  <p className="text-slate-400 text-xs">{coin.balance} {coin.symbol}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-white font-medium text-sm">${coin.value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                <div className={clsx('flex items-center justify-end gap-1 text-xs', coin.change24h >= 0 ? 'text-green-400' : 'text-red-400')}>
                  {coin.change24h >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {Math.abs(coin.change24h)}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-slate-800 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-semibold">Recent Transactions</h3>
          <span className="text-blue-400 text-sm cursor-pointer hover:text-blue-300">View all</span>
        </div>
        <div className="space-y-3">
          {recentTransactions.map((tx) => (
            <div key={tx.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-700/50 transition-colors">
              <div className="flex items-center gap-3">
                <div className={clsx('w-9 h-9 rounded-full flex items-center justify-center', getTransactionColor(tx.type))}>
                  {getTransactionIcon(tx.type)}
                </div>
                <div>
                  <p className="text-white font-medium text-sm capitalize">{tx.type} {tx.symbol}</p>
                  <p className="text-slate-400 text-xs">{formatDate(tx.date)}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={clsx('font-medium text-sm', tx.type === 'receive' || tx.type === 'buy' ? 'text-green-400' : 'text-white')}>
                  {tx.type === 'receive' || tx.type === 'buy' ? '+' : '-'}{tx.amount} {tx.symbol}
                </p>
                <p className="text-slate-400 text-xs">${tx.value.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

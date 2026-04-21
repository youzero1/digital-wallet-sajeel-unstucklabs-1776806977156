'use client';

import { TrendingUp, TrendingDown } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { coins, portfolioChartData } from '@/data/mockData';
import { AreaChart, Area, XAxis, YAxis } from 'recharts';
import clsx from 'clsx';

const totalBalance = coins.reduce((sum, coin) => sum + coin.value, 0);

const pieData = coins.map((coin) => ({
  name: coin.symbol,
  value: coin.value,
  color: coin.color,
}));

export default function Portfolio() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Portfolio</h1>
        <p className="text-slate-400 text-sm mt-1">Your asset allocation</p>
      </div>

      {/* Total value */}
      <div className="bg-slate-800 rounded-2xl p-6">
        <p className="text-slate-400 text-sm">Total Value</p>
        <h2 className="text-3xl font-bold text-white mt-1">${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h2>
        <div className="flex items-center gap-2 mt-2">
          <div className="flex items-center gap-1 text-green-400">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm">+76.4% all time</span>
          </div>
          <span className="text-slate-500">•</span>
          <span className="text-green-400 text-sm">+4.57% today</span>
        </div>
      </div>

      {/* Pie Chart */}
      <div className="bg-slate-800 rounded-2xl p-6">
        <h3 className="text-white font-semibold mb-4">Asset Allocation</h3>
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={110}
              paddingAngle={3}
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: '1px solid #334155',
                borderRadius: '8px',
                color: '#f8fafc',
              }}
              formatter={(value: number) => [`$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, 'Value']}
            />
            <Legend
              formatter={(value) => <span style={{ color: '#94a3b8', fontSize: '12px' }}>{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Performance Chart */}
      <div className="bg-slate-800 rounded-2xl p-6">
        <h3 className="text-white font-semibold mb-4">Monthly Performance</h3>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={portfolioChartData}>
            <defs>
              <linearGradient id="colorValue2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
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
              stroke="#8b5cf6"
              strokeWidth={2}
              fill="url(#colorValue2)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Holdings Table */}
      <div className="bg-slate-800 rounded-2xl p-6">
        <h3 className="text-white font-semibold mb-4">Holdings</h3>
        <div className="space-y-3">
          {coins.map((coin) => {
            const percentage = (coin.value / totalBalance) * 100;
            return (
              <div key={coin.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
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
                <div className="relative h-1.5 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="absolute left-0 top-0 h-full rounded-full transition-all"
                    style={{ width: `${percentage}%`, backgroundColor: coin.color }}
                  />
                </div>
                <p className="text-slate-500 text-xs text-right">{percentage.toFixed(1)}% of portfolio</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

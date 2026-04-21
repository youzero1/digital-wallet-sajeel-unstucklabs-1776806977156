'use client';

import { useState } from 'react';
import { ArrowUpRight, ArrowDownLeft, RefreshCw, ShoppingCart, Search, Filter } from 'lucide-react';
import { transactions } from '@/data/mockData';
import { Transaction } from '@/types';
import clsx from 'clsx';

type FilterType = 'all' | 'send' | 'receive' | 'swap' | 'buy';

export default function Transactions() {
  const [filter, setFilter] = useState<FilterType>('all');
  const [search, setSearch] = useState('');

  const filteredTransactions = transactions.filter((tx) => {
    const matchesFilter = filter === 'all' || tx.type === filter;
    const matchesSearch =
      tx.coin.toLowerCase().includes(search.toLowerCase()) ||
      tx.symbol.toLowerCase().includes(search.toLowerCase()) ||
      tx.hash.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getIcon = (type: string) => {
    switch (type) {
      case 'receive': return <ArrowDownLeft className="w-4 h-4" />;
      case 'send': return <ArrowUpRight className="w-4 h-4" />;
      case 'swap': return <RefreshCw className="w-4 h-4" />;
      case 'buy': return <ShoppingCart className="w-4 h-4" />;
      default: return <ArrowUpRight className="w-4 h-4" />;
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case 'receive': return 'text-green-400 bg-green-400/10';
      case 'send': return 'text-red-400 bg-red-400/10';
      case 'swap': return 'text-blue-400 bg-blue-400/10';
      case 'buy': return 'text-purple-400 bg-purple-400/10';
      default: return 'text-slate-400 bg-slate-400/10';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-400 bg-green-400/10';
      case 'pending': return 'text-yellow-400 bg-yellow-400/10';
      case 'failed': return 'text-red-400 bg-red-400/10';
      default: return 'text-slate-400 bg-slate-400/10';
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Transactions</h1>
        <p className="text-slate-400 text-sm mt-1">Your transaction history</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={search}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto">
          {(['all', 'send', 'receive', 'swap', 'buy'] as FilterType[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={clsx(
                'flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors',
                filter === f ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
              )}
            >
              <Filter className="w-3 h-3" />
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Transactions List */}
      <div className="bg-slate-800 rounded-2xl divide-y divide-slate-700">
        {filteredTransactions.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-slate-400">No transactions found</p>
          </div>
        ) : (
          filteredTransactions.map((tx: Transaction) => (
            <div key={tx.id} className="p-4 hover:bg-slate-700/30 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={clsx('w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0', getColor(tx.type))}>
                    {getIcon(tx.type)}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-white font-medium text-sm capitalize">{tx.type} {tx.symbol}</p>
                      <span className={clsx('px-2 py-0.5 rounded-full text-xs font-medium', getStatusColor(tx.status))}>
                        {tx.status}
                      </span>
                    </div>
                    <p className="text-slate-400 text-xs mt-0.5">{formatDate(tx.date)}</p>
                    <p className="text-slate-500 text-xs mt-0.5 truncate max-w-xs">{tx.hash}</p>
                  </div>
                </div>
                <div className="text-right flex-shrink-0 ml-4">
                  <p className={clsx('font-semibold text-sm', tx.type === 'receive' || tx.type === 'buy' ? 'text-green-400' : 'text-white')}>
                    {tx.type === 'receive' || tx.type === 'buy' ? '+' : '-'}{tx.amount} {tx.symbol}
                  </p>
                  <p className="text-slate-400 text-xs mt-0.5">${tx.value.toLocaleString()}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

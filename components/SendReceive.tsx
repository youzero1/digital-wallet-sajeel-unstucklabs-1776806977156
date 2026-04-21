'use client';

import { useState } from 'react';
import { Send, Download, Copy, Check, QrCode, ArrowRight } from 'lucide-react';
import { coins } from '@/data/mockData';
import { Coin } from '@/types';
import clsx from 'clsx';

type Mode = 'send' | 'receive';

export default function SendReceive() {
  const [mode, setMode] = useState<Mode>('send');
  const [selectedCoin, setSelectedCoin] = useState<Coin>(coins[0]);
  const [amount, setAmount] = useState('');
  const [address, setAddress] = useState('');
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  const myAddress = '0x742d35Cc6634C0532925a3b844Bc454e4438f44e';

  const handleCopy = () => {
    navigator.clipboard.writeText(myAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSend = () => {
    if (!amount || !address) return;
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setAmount('');
      setAddress('');
    }, 3000);
  };

  const usdValue = parseFloat(amount) * selectedCoin.price || 0;

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Send & Receive</h1>
        <p className="text-slate-400 text-sm mt-1">Transfer your crypto assets</p>
      </div>

      {/* Mode Toggle */}
      <div className="flex bg-slate-800 rounded-2xl p-1">
        <button
          onClick={() => setMode('send')}
          className={clsx(
            'flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium transition-all',
            mode === 'send' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
          )}
        >
          <Send className="w-4 h-4" />
          Send
        </button>
        <button
          onClick={() => setMode('receive')}
          className={clsx(
            'flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium transition-all',
            mode === 'receive' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
          )}
        >
          <Download className="w-4 h-4" />
          Receive
        </button>
      </div>

      {mode === 'send' ? (
        <div className="space-y-4">
          {/* Select Coin */}
          <div className="bg-slate-800 rounded-2xl p-4">
            <label className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-3 block">Select Asset</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {coins.map((coin) => (
                <button
                  key={coin.id}
                  onClick={() => setSelectedCoin(coin)}
                  className={clsx(
                    'flex items-center gap-2 p-3 rounded-xl text-sm transition-all',
                    selectedCoin.id === coin.id
                      ? 'ring-2 ring-blue-500 bg-blue-500/10'
                      : 'bg-slate-700/50 hover:bg-slate-700'
                  )}
                >
                  <span
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                    style={{ backgroundColor: coin.color + '20', color: coin.color }}
                  >
                    {coin.icon}
                  </span>
                  <div className="text-left min-w-0">
                    <p className="text-white font-medium text-xs">{coin.symbol}</p>
                    <p className="text-slate-400 text-xs truncate">{coin.balance}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Amount */}
          <div className="bg-slate-800 rounded-2xl p-4">
            <label className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-3 block">Amount</label>
            <div className="flex items-center gap-3">
              <input
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAmount(e.target.value)}
                className="flex-1 bg-transparent text-2xl font-bold text-white placeholder-slate-600 focus:outline-none"
              />
              <span className="text-slate-400 font-medium">{selectedCoin.symbol}</span>
            </div>
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-700">
              <span className="text-slate-400 text-sm">≈ ${usdValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              <button
                onClick={() => setAmount(selectedCoin.balance.toString())}
                className="text-blue-400 text-xs hover:text-blue-300 font-medium"
              >
                MAX
              </button>
            </div>
          </div>

          {/* Address */}
          <div className="bg-slate-800 rounded-2xl p-4">
            <label className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-3 block">Recipient Address</label>
            <input
              type="text"
              placeholder="Enter wallet address..."
              value={address}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAddress(e.target.value)}
              className="w-full bg-transparent text-white placeholder-slate-600 focus:outline-none text-sm"
            />
          </div>

          {/* Fee info */}
          <div className="bg-slate-800 rounded-2xl p-4 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Network fee</span>
              <span className="text-white">~0.0001 {selectedCoin.symbol}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Estimated time</span>
              <span className="text-white">~2 minutes</span>
            </div>
            <div className="flex items-center justify-between text-sm font-medium">
              <span className="text-slate-300">Total</span>
              <span className="text-white">{amount ? (parseFloat(amount) + 0.0001).toFixed(6) : '0.000100'} {selectedCoin.symbol}</span>
            </div>
          </div>

          {/* Send button */}
          {sent ? (
            <div className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-green-600 text-white font-semibold">
              <Check className="w-5 h-5" />
              Transaction Sent!
            </div>
          ) : (
            <button
              onClick={handleSend}
              disabled={!amount || !address}
              className={clsx(
                'w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-semibold transition-all',
                amount && address
                  ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20'
                  : 'bg-slate-700 text-slate-500 cursor-not-allowed'
              )}
            >
              <ArrowRight className="w-5 h-5" />
              Send {selectedCoin.symbol}
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {/* QR Code placeholder */}
          <div className="bg-slate-800 rounded-2xl p-6 flex flex-col items-center gap-4">
            <div className="w-48 h-48 bg-white rounded-2xl flex items-center justify-center">
              <div className="w-36 h-36 bg-slate-900 rounded-xl flex items-center justify-center">
                <QrCode className="w-24 h-24 text-white" />
              </div>
            </div>
            <div className="text-center">
              <p className="text-white font-medium">Scan to receive</p>
              <p className="text-slate-400 text-sm mt-1">Send only Ethereum (ETH) to this address</p>
            </div>
          </div>

          {/* Address */}
          <div className="bg-slate-800 rounded-2xl p-4">
            <label className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-3 block">Your Wallet Address</label>
            <div className="flex items-center gap-3">
              <p className="flex-1 text-white text-sm font-mono break-all">{myAddress}</p>
              <button
                onClick={handleCopy}
                className={clsx(
                  'flex-shrink-0 p-2 rounded-lg transition-colors',
                  copied ? 'bg-green-600/20 text-green-400' : 'bg-slate-700 text-slate-400 hover:text-white'
                )}
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Select coin for receive */}
          <div className="bg-slate-800 rounded-2xl p-4">
            <label className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-3 block">Select Asset to Receive</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {coins.map((coin) => (
                <button
                  key={coin.id}
                  onClick={() => setSelectedCoin(coin)}
                  className={clsx(
                    'flex items-center gap-2 p-3 rounded-xl text-sm transition-all',
                    selectedCoin.id === coin.id
                      ? 'ring-2 ring-blue-500 bg-blue-500/10'
                      : 'bg-slate-700/50 hover:bg-slate-700'
                  )}
                >
                  <span
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                    style={{ backgroundColor: coin.color + '20', color: coin.color }}
                  >
                    {coin.icon}
                  </span>
                  <div className="text-left min-w-0">
                    <p className="text-white font-medium text-xs">{coin.symbol}</p>
                    <p className="text-slate-400 text-xs">{coin.name}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-blue-600/10 border border-blue-600/20 rounded-2xl p-4">
            <p className="text-blue-400 text-sm">
              ⚠️ Only send <strong>{selectedCoin.name} ({selectedCoin.symbol})</strong> to this address. Sending other assets may result in permanent loss.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

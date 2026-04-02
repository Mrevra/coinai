import React from 'react';

export default function Dashboard() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {/* Portfolio Overview */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl col-span-1 lg:col-span-3">
        <h2 className="text-sm font-medium text-slate-400 mb-2">Total Balance</h2>
        <div className="flex items-end gap-4">
          <p className="text-4xl font-bold tracking-tight">$45,231.89</p>
          <p className="text-emerald-400 font-medium text-sm mb-1">+5.2% (24h)</p>
        </div>
      </div>

      {/* Metrics */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
        <h3 className="text-sm font-medium text-slate-400 mb-1">ROI (30d)</h3>
        <p className="text-2xl font-semibold text-emerald-400">+12.4%</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
        <h3 className="text-sm font-medium text-slate-400 mb-1">Max Drawdown</h3>
        <p className="text-2xl font-semibold text-rose-400">-4.2%</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
        <h3 className="text-sm font-medium text-slate-400 mb-1">Active Engine</h3>
        <p className="text-2xl font-semibold text-blue-400">Mean Reversion v1</p>
      </div>

      {/* Recent Activity */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl col-span-1 lg:col-span-3">
        <h3 className="text-lg font-medium text-slate-200 mb-4">Recent Trades</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-400 uppercase bg-slate-950">
              <tr>
                <th className="px-4 py-3 rounded-tl-lg">Asset</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3 rounded-tr-lg">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-800">
                <td className="px-4 py-3 font-medium">BTC/USDT</td>
                <td className="px-4 py-3 text-emerald-400">BUY</td>
                <td className="px-4 py-3">$64,230</td>
                <td className="px-4 py-3">0.05</td>
                <td className="px-4 py-3">COMPLETED</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">ETH/USDT</td>
                <td className="px-4 py-3 text-rose-400">SELL</td>
                <td className="px-4 py-3">$3,450</td>
                <td className="px-4 py-3">1.2</td>
                <td className="px-4 py-3">COMPLETED</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

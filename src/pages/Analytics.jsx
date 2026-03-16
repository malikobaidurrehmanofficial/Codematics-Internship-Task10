import { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const Analytics = () => {
  const { transactions } = useFinance();
  const [timeFilter, setTimeFilter] = useState('6M');
  
  const generateChartData = () => {
    const data = [
      { name: 'Jan', Income: 4000, Expense: 2400 },
      { name: 'Feb', Income: 3000, Expense: 1398 },
      { name: 'Mar', Income: 2000, Expense: 9800 },
      { name: 'Apr', Income: 2780, Expense: 3908 },
      { name: 'May', Income: 1890, Expense: 4800 },
      { name: 'Jun', Income: 2390, Expense: 3800 },
    ];
    return data;
  };

  const chartData = generateChartData();

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl border border-slate-700">
          <p className="text-xs text-gray-400 mb-2 font-medium">{label}</p>
          {payload.map((entry, idx) => (
            <p key={idx} className="text-sm font-semibold" style={{ color: entry.color }}>
              {entry.name}: ${entry.value.toLocaleString()}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-poppins text-gray-900 dark:text-white">Analytics</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Income vs expenses breakdown</p>
        </div>
        <div className="flex bg-gray-100 dark:bg-slate-800 p-1 rounded-xl border border-gray-200 dark:border-slate-700">
           {['1M', '6M', '1Y', 'ALL'].map(filter => (
             <button
               key={filter}
               onClick={() => setTimeFilter(filter)}
               className={`px-4 py-1.5 text-sm font-semibold rounded-lg transition-all ${
                 timeFilter === filter 
                   ? 'bg-white dark:bg-slate-700 text-gray-900 dark:text-white shadow-sm' 
                   : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
               }`}
             >
               {filter}
             </button>
           ))}
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Income vs Expenses</h3>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 20, right: 30, left: -20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" opacity={0.5} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dx={-10} tickFormatter={(value) => `$${value}`} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: '#6366f1', opacity: 0.05 }} />
              <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ paddingBottom: '20px' }}  
                formatter={(value) => <span className="text-sm font-medium text-gray-600 dark:text-gray-400">{value}</span>}
              />
              <Bar dataKey="Income" fill="#34d399" radius={[6, 6, 0, 0]} maxBarSize={40} animationDuration={1200} animationEasing="ease-out" />
              <Bar dataKey="Expense" fill="#fb7185" radius={[6, 6, 0, 0]} maxBarSize={40} animationDuration={1200} animationEasing="ease-out" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
         <div className="glass-card p-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-5">Top Spending Categories</h3>
            <div className="space-y-4">
               {[
                 { cat: 'Housing', amount: 1500, color: 'bg-indigo-500', pct: 60 },
                 { cat: 'Food', amount: 700, color: 'bg-emerald-500', pct: 28 },
                 { cat: 'Transport', amount: 300, color: 'bg-amber-500', pct: 12 },
               ].map((item, idx) => (
                 <div key={idx} className="space-y-2">
                   <div className="flex items-center justify-between">
                      <span className="text-gray-700 dark:text-gray-300 font-semibold">{item.cat}</span>
                      <span className="text-gray-900 dark:text-white font-bold">${item.amount.toFixed(2)}</span>
                   </div>
                   <div className="w-full h-2 bg-gray-100 dark:bg-slate-700 rounded-full overflow-hidden">
                     <div className={`h-full ${item.color} rounded-full transition-all duration-700`} style={{ width: `${item.pct}%` }}></div>
                   </div>
                 </div>
               ))}
            </div>
         </div>
         <div className="glass-card p-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-5">Insights</h3>
            <div className="space-y-4">
              <div className="p-4 bg-emerald-50 dark:bg-emerald-500/10 rounded-xl border border-emerald-200 dark:border-emerald-500/20">
                 <p className="text-emerald-800 dark:text-emerald-300 font-medium text-sm leading-relaxed">
                   📈 You saved 15% more this month compared to the last 6 months average.
                 </p>
              </div>
              <div className="p-4 bg-amber-50 dark:bg-amber-500/10 rounded-xl border border-amber-200 dark:border-amber-500/20">
                 <p className="text-amber-800 dark:text-amber-300 font-medium text-sm leading-relaxed">
                   ⚠️ Food expenses are trending 12% higher than your set budget limit.
                 </p>
              </div>
              <div className="p-4 bg-indigo-50 dark:bg-indigo-500/10 rounded-xl border border-indigo-200 dark:border-indigo-500/20">
                 <p className="text-indigo-800 dark:text-indigo-300 font-medium text-sm leading-relaxed">
                   💡 Keeping housing costs under $1,500 was your biggest savings driver.
                 </p>
              </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Analytics;

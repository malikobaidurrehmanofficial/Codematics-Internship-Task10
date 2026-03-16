import { useFinance } from '../context/FinanceContext';
import { Link } from 'react-router-dom';
import { HiOutlineTrendingUp, HiOutlineTrendingDown, HiOutlineCreditCard, HiOutlineCash, HiOutlineArrowRight } from 'react-icons/hi';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const Dashboard = () => {
  const { transactions, getDashboardData } = useFinance();
  const { totalIncome, balance, monthlyIncome, monthlyExpense } = getDashboardData();
  
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  };

  const spendingData = [
    { name: '1st', value: monthlyExpense * 0.1 || 120 },
    { name: '5th', value: monthlyExpense * 0.25 || 340 },
    { name: '10th', value: monthlyExpense * 0.4 || 560 },
    { name: '15th', value: monthlyExpense * 0.5 || 890 },
    { name: '20th', value: monthlyExpense * 0.7 || 1200 },
    { name: '25th', value: monthlyExpense * 0.9 || 1800 },
    { name: '30th', value: monthlyExpense || 2400 },
  ];

  const categoryColors = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
  
  const expenseTransactions = transactions.filter(t => t.type === 'expense');
  const categoryTotals = expenseTransactions.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
    return acc;
  }, {});
  
  let pieData = Object.keys(categoryTotals).map((cat, index) => ({
    name: cat,
    value: categoryTotals[cat],
    color: categoryColors[index % categoryColors.length]
  }));

  if (pieData.length === 0) {
    pieData = [
      { name: 'Housing', value: 1500, color: '#6366f1' },
      { name: 'Food', value: 600, color: '#10b981' },
      { name: 'Transport', value: 300, color: '#f59e0b' },
      { name: 'Misc', value: 200, color: '#ef4444' },
    ];
  }

  const recentTransactions = transactions.slice(0, 5);

  const summaryCards = [
    { label: 'Total Balance', value: formatCurrency(balance), icon: HiOutlineCreditCard, color: 'text-indigo-600 dark:text-indigo-400', bg: 'bg-indigo-50 dark:bg-indigo-500/10', border: 'border-l-indigo-500' },
    { label: 'Monthly Income', value: formatCurrency(monthlyIncome), icon: HiOutlineTrendingUp, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-500/10', border: 'border-l-emerald-500' },
    { label: 'Monthly Expense', value: formatCurrency(monthlyExpense), icon: HiOutlineTrendingDown, color: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-50 dark:bg-rose-500/10', border: 'border-l-rose-500' },
    { label: 'Savings Rate', value: `${monthlyIncome > 0 ? Math.round(((monthlyIncome - monthlyExpense) / monthlyIncome) * 100) : 0}%`, icon: HiOutlineCash, color: 'text-violet-600 dark:text-violet-400', bg: 'bg-violet-50 dark:bg-violet-500/10', border: 'border-l-violet-500' },
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 dark:bg-slate-700 text-white px-4 py-3 rounded-xl shadow-xl border border-slate-700 dark:border-slate-600">
          <p className="text-xs text-gray-400 mb-1">{label}</p>
          <p className="text-sm font-bold">{formatCurrency(payload[0].value)}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-poppins text-gray-900 dark:text-white">Overview</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Your financial snapshot</p>
        </div>
        <div className="text-sm text-gray-400 dark:text-gray-500 font-medium">
          Last updated: {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {summaryCards.map((card, i) => (
          <div key={i} className={`glass-card p-6 border-l-4 ${card.border} hover:-translate-y-1 transition-all duration-300 cursor-default`}>
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">{card.label}</p>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-2">{card.value}</h3>
              </div>
              <div className={`p-3 ${card.bg} rounded-xl`}>
                <card.icon className={`w-6 h-6 ${card.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="glass-card p-6 lg:col-span-2">
           <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Spending Trends</h3>
           <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={spendingData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorValueDB" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" opacity={0.5} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dx={-10} tickFormatter={(value) => `$${value}`} />
                <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#6366f1', strokeWidth: 1, strokeDasharray: '4 4' }} />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#6366f1" 
                  strokeWidth={3} 
                  fillOpacity={1} 
                  fill="url(#colorValueDB)" 
                  animationDuration={1500}
                  animationEasing="ease-out"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="glass-card p-6">
           <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Expense Breakdown</h3>
           <div className="h-64 w-full">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                    stroke="none"
                    animationDuration={1200}
                    animationEasing="ease-out"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-slate-900 text-white px-3 py-2 rounded-lg shadow-xl text-sm">
                            <span className="font-semibold">{payload[0].name}</span>: {formatCurrency(payload[0].value)}
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" 
                    formatter={(value) => <span className="text-sm text-gray-600 dark:text-gray-400">{value}</span>}
                  />
                </PieChart>
             </ResponsiveContainer>
           </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="glass-card overflow-hidden">
         <div className="p-6 border-b border-gray-100 dark:border-slate-700 flex justify-between items-center">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Recent Transactions</h3>
            <Link to="/transactions" className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors flex items-center gap-1">
              View All <HiOutlineArrowRight className="w-4 h-4" />
            </Link>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
               <thead className="bg-gray-50 dark:bg-slate-800/80 text-gray-500 dark:text-gray-400 font-semibold text-xs uppercase tracking-wider">
                  <tr>
                     <th className="px-6 py-4">Transaction</th>
                     <th className="px-6 py-4">Category</th>
                     <th className="px-6 py-4">Date</th>
                     <th className="px-6 py-4 text-right">Amount</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100 dark:divide-slate-700/50">
                 {recentTransactions.length > 0 ? (
                   recentTransactions.map((t) => (
                    <tr key={t.id} className="hover:bg-gray-50/80 dark:hover:bg-slate-800/50 transition-colors">
                       <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">{t.title}</td>
                       <td className="px-6 py-4">
                         <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold bg-gray-100 text-gray-700 dark:bg-slate-700 dark:text-gray-300">
                           {t.category}
                         </span>
                       </td>
                       <td className="px-6 py-4 text-gray-500 dark:text-gray-400">{new Date(t.date).toLocaleDateString()}</td>
                       <td className={`px-6 py-4 text-right font-bold ${t.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-900 dark:text-white'}`}>
                         {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                       </td>
                    </tr>
                   ))
                 ) : (
                   <tr>
                     <td colSpan="4" className="px-6 py-16">
                        <div className="flex flex-col items-center justify-center text-center">
                           <div className="w-16 h-16 bg-gray-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center mb-4">
                             <HiOutlineCash className="w-8 h-8 text-gray-300 dark:text-gray-600" />
                           </div>
                           <p className="font-bold text-gray-900 dark:text-white mb-1">No recent activity</p>
                           <p className="text-sm text-gray-500 dark:text-gray-400">Your recent transactions will appear here.</p>
                        </div>
                     </td>
                   </tr>
                 )}
               </tbody>
            </table>
         </div>
      </div>
    </div>
  );
};

export default Dashboard;

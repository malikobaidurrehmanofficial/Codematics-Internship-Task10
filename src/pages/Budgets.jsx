import { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { HiOutlineChartPie, HiOutlinePlus, HiOutlineTrash } from 'react-icons/hi';
import { motion, AnimatePresence } from 'framer-motion';

const Budgets = () => {
  const { budgets, updateBudget, deleteBudget, transactions } = useFinance();
  const [isAdding, setIsAdding] = useState(false);
  const [newCat, setNewCat] = useState('Housing');
  const [newLimit, setNewLimit] = useState('');

  const availableCategories = ['Food', 'Housing', 'Transport', 'Entertainment', 'Salary', 'Misc'].filter(c => !budgets[c]);

  // Calculate used budgets based on current month expenses
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  
  const usedAmounts = {};
  transactions.forEach(t => {
    const tDate = new Date(t.date);
    if (t.type === 'expense' && tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear) {
      usedAmounts[t.category] = (usedAmounts[t.category] || 0) + Number(t.amount);
    }
  });

  const handleAddBudget = (e) => {
    e.preventDefault();
    if (newCat && newLimit) {
      updateBudget(newCat, Number(newLimit));
      setIsAdding(false);
      setNewLimit('');
      if (availableCategories.length > 1) {
        setNewCat(availableCategories.find(c => c !== newCat) || availableCategories[0]);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
        <h1 className="text-2xl font-bold font-poppins text-gray-900 dark:text-white">Budgets</h1>
        {!isAdding && availableCategories.length > 0 && (
          <button 
            onClick={() => setIsAdding(true)}
            className="px-4 py-2 bg-primary hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm shadow-primary/30 flex items-center gap-2"
          >
            <HiOutlinePlus className="w-4 h-4" />
            Add Budget
          </button>
        )}
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <form onSubmit={handleAddBudget} className="glass-card p-6 mb-6 flex flex-col sm:flex-row gap-4 items-end">
              <div className="flex-1 w-full">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category</label>
                <select
                  value={newCat}
                  onChange={(e) => setNewCat(e.target.value)}
                  className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary text-gray-900 dark:text-white outline-none transition-all"
                >
                  {availableCategories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="flex-1 w-full">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Monthly Limit</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-gray-500 sm:text-sm">$</span>
                  </div>
                  <input 
                    type="number" 
                    required min="1" step="1"
                    value={newLimit}
                    onChange={(e) => setNewLimit(e.target.value)}
                    className="w-full pl-7 pr-4 py-2.5 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary text-gray-900 dark:text-white outline-none transition-all"
                    placeholder="500"
                  />
                </div>
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                 <button type="button" onClick={() => setIsAdding(false)} className="px-6 py-2.5 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors">Cancel</button>
                 <button type="submit" className="px-6 py-2.5 bg-primary hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors">Save</button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.keys(budgets).length === 0 ? (
           <div className="col-span-full glass-card p-12 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                 <HiOutlineChartPie className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">No budgets set</h3>
              <p className="text-gray-500 dark:text-gray-400 max-w-sm mb-6">Create budgets to track your spending limits and reach your financial goals faster.</p>
              {!isAdding && (
                 <button onClick={() => setIsAdding(true)} className="px-6 py-2.5 bg-primary text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors">
                    Create First Budget
                 </button>
              )}
           </div>
        ) : (
          Object.entries(budgets).map(([category, limit]) => {
            const used = usedAmounts[category] || 0;
            const percent = limit > 0 ? (used / limit) * 100 : 0;
            const cappedPercent = Math.min(100, Math.round(percent));
            
            let colorClass = "bg-success";
            let warningText = null;
            
            if (percent >= 100) {
              colorClass = "bg-danger";
              warningText = "Budget exceeded!";
            } else if (percent >= 80) {
              colorClass = "bg-warning";
              warningText = "Nearing limit";
            } else if (percent >= 50) {
              colorClass = "bg-primary";
            }

            return (
              <div key={category} className="glass-card p-6 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                   <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-slate-800 flex items-center justify-center text-gray-600 dark:text-gray-300 font-medium">
                         {category.charAt(0)}
                      </div>
                      <div>
                         <h3 className="font-bold text-gray-900 dark:text-white">{category}</h3>
                         {warningText && <p className={`text-xs font-medium ${percent >= 100 ? 'text-danger' : 'text-warning'}`}>{warningText}</p>}
                      </div>
                   </div>
                   <button onClick={() => deleteBudget(category)} className="p-1.5 text-gray-400 hover:text-danger rounded-md transition-colors hover:bg-red-50 dark:hover:bg-slate-800">
                      <HiOutlineTrash className="w-4 h-4" />
                   </button>
                </div>
                
                <div className="mt-auto space-y-2">
                   <div className="flex justify-between text-sm">
                      <span className="font-medium text-gray-900 dark:text-white">${used.toFixed(2)}</span>
                      <span className="text-gray-500">of ${limit}</span>
                   </div>
                   <div className="w-full h-2.5 bg-gray-100 dark:bg-slate-700 rounded-full overflow-hidden">
                      <motion.div 
                         initial={{ width: 0 }}
                         animate={{ width: `${cappedPercent}%` }}
                         transition={{ duration: 1, ease: 'easeOut' }}
                         className={`h-full ${colorClass} rounded-full`}
                      ></motion.div>
                   </div>
                   <div className="text-xs text-right text-gray-500 font-medium whitespace-nowrap">
                      {Math.max(0, limit - used).toFixed(2)} left
                   </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Budgets;

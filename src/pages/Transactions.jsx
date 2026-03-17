import { useState, useMemo, useEffect } from 'react';
import { useFinance } from '../context/FinanceContext';
import { HiOutlineSearch, HiOutlinePencil, HiOutlineTrash, HiOutlineFilter, HiOutlinePlusCircle, HiOutlineCalendar } from 'react-icons/hi';
import AddTransactionModal from '../components/dashboard/AddTransactionModal';

const Transactions = () => {
  const { transactions, deleteTransaction } = useFinance();
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [transactionToEdit, setTransactionToEdit] = useState(null);

  const categories = ['All', 'Food', 'Housing', 'Transport', 'Entertainment', 'Salary', 'Misc'];

  // Debounced search — 300ms delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const query = debouncedSearch.toLowerCase();
      const matchesSearch = 
        t.title.toLowerCase().includes(query) ||
        t.category.toLowerCase().includes(query) ||
        (t.notes && t.notes.toLowerCase().includes(query));
      const matchesCategory = filterCategory === 'All' || t.category === filterCategory;
      
      // Date range filter
      let matchesDate = true;
      if (dateFrom) {
        matchesDate = matchesDate && t.date >= dateFrom;
      }
      if (dateTo) {
        matchesDate = matchesDate && t.date <= dateTo;
      }
      
      return matchesSearch && matchesCategory && matchesDate;
    });
  }, [transactions, debouncedSearch, filterCategory, dateFrom, dateTo]);

  const handleEdit = (t) => {
    setTransactionToEdit(t);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setTransactionToEdit(null);
    setIsModalOpen(true);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setFilterCategory('All');
    setDateFrom('');
    setDateTo('');
  };

  const hasActiveFilters = searchTerm || filterCategory !== 'All' || dateFrom || dateTo;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-poppins text-gray-900 dark:text-white">Transactions</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{transactions.length} total entries</p>
        </div>
        <button 
          onClick={handleAddNew}
          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition-all shadow-md shadow-indigo-500/25 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
        >
          <HiOutlinePlusCircle className="w-5 h-5" />
          New Transaction
        </button>
      </div>

      <div className="glass-card p-5 sm:p-6">
        {/* Search + Category Filter */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <HiOutlineSearch className="w-5 h-5 text-gray-400" />
            </div>
            <input 
              type="text" 
              placeholder="Search by title, category, or notes..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 text-gray-900 dark:text-white outline-none transition-all"
            />
            {searchTerm !== debouncedSearch && (
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                <div className="w-4 h-4 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}
          </div>
          
          <div className="relative min-w-[160px]">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <HiOutlineFilter className="w-5 h-5 text-gray-400" />
            </div>
            <select 
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 text-gray-900 dark:text-white outline-none transition-all appearance-none cursor-pointer"
            >
              {categories.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Date Range Filter */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6 items-center">
          <div className="flex items-center gap-2 flex-1 w-full sm:w-auto">
            <HiOutlineCalendar className="w-5 h-5 text-gray-400 shrink-0" />
            <input 
              type="date" 
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="flex-1 px-3 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition-all"
              placeholder="From"
            />
            <span className="text-gray-400 text-sm font-medium">to</span>
            <input 
              type="date" 
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="flex-1 px-3 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition-all"
              placeholder="To"
            />
          </div>
          {hasActiveFilters && (
            <button 
              onClick={clearFilters}
              className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors whitespace-nowrap"
            >
              Clear all filters
            </button>
          )}
        </div>

        {/* Results count */}
        {hasActiveFilters && filteredTransactions.length !== transactions.length && (
          <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-4">
            Showing {filteredTransactions.length} of {transactions.length} transactions
          </p>
        )}

        <div className="overflow-x-auto rounded-xl border border-gray-100 dark:border-slate-700">
          <table className="w-full text-left text-sm whitespace-nowrap">
             <thead className="bg-gray-50 dark:bg-slate-800/80 text-gray-500 dark:text-gray-400 font-semibold text-xs uppercase tracking-wider">
                <tr>
                   <th className="px-6 py-4">Title</th>
                   <th className="px-6 py-4">Category</th>
                   <th className="px-6 py-4">Date</th>
                   <th className="px-6 py-4 text-right">Amount</th>
                   <th className="px-6 py-4 text-center">Actions</th>
                </tr>
             </thead>
             <tbody className="divide-y divide-gray-100 dark:divide-slate-700/50">
               {filteredTransactions.length > 0 ? (
                 filteredTransactions.map((t) => (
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
                     <td className="px-6 py-4 text-center">
                       <div className="flex items-center justify-center gap-1">
                         <button 
                           onClick={() => handleEdit(t)}
                           className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-400 rounded-lg transition-all"
                         >
                           <HiOutlinePencil className="w-4 h-4" />
                         </button>
                         <button 
                           onClick={() => deleteTransaction(t.id)}
                           className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 dark:hover:text-red-400 rounded-lg transition-all"
                         >
                           <HiOutlineTrash className="w-4 h-4" />
                         </button>
                       </div>
                     </td>
                  </tr>
                 ))
               ) : (
                 <tr>
                   <td colSpan="5" className="px-6 py-20">
                     <div className="flex flex-col items-center justify-center max-w-sm mx-auto text-center">
                       <div className="w-20 h-20 bg-gray-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center mb-5">
                         <HiOutlinePlusCircle className="w-10 h-10 text-gray-300 dark:text-gray-600" />
                       </div>
                       <p className="font-bold text-gray-900 dark:text-white text-lg mb-2">No transactions yet</p>
                       <p className="text-sm mb-6 text-gray-500 dark:text-gray-400 leading-relaxed">Start tracking your finances by adding your first transaction.</p>
                       <button onClick={handleAddNew} className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm rounded-xl transition-all shadow-md shadow-indigo-500/25">
                         Add Your First Transaction
                       </button>
                     </div>
                   </td>
                 </tr>
               )}
             </tbody>
          </table>
        </div>
      </div>

      <AddTransactionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        transactionToEdit={transactionToEdit}
      />
    </div>
  );
};

export default Transactions;

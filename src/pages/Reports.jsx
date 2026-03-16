import { useFinance } from '../context/FinanceContext';
import { HiOutlineDownload, HiOutlineDocumentText } from 'react-icons/hi';
import { useState } from 'react';

const Reports = () => {
  const { transactions } = useFinance();
  const [isExporting, setIsExporting] = useState(false);

  const exportCSV = () => {
    setIsExporting(true);
    
    // Create CSV content
    const headers = ['ID', 'Date', 'Type', 'Title', 'Category', 'Amount'];
    const csvContent = [
      headers.join(','),
      ...transactions.map(t => 
        `"${t.id}","${t.date}","${t.type}","${t.title}","${t.category}","${t.amount}"`
      )
    ].join('\n');

    // Create blobs
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `flow_fund_transactions_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    setTimeout(() => setIsExporting(false), 800);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
        <h1 className="text-2xl font-bold font-poppins text-gray-900 dark:text-white">Reports</h1>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="glass-card p-6 md:p-8">
          <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center text-blue-500 mb-6">
             <HiOutlineDocumentText className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Transaction History</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
            Download your complete transaction history as a CSV file. This is useful for importing into spreadsheets or other accounting software like Excel, Google Sheets, or Numbers.
          </p>
          <button 
            onClick={exportCSV}
            disabled={isExporting || transactions.length === 0}
            className="w-full sm:w-auto px-6 py-3 bg-primary hover:bg-indigo-700 disabled:bg-gray-300 disabled:dark:bg-slate-700 disabled:dark:text-gray-500 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm shadow-primary/30"
          >
            <HiOutlineDownload className="w-5 h-5" />
            {isExporting ? 'Exporting...' : 'Export CSV'}
          </button>
          {transactions.length === 0 && (
             <p className="mt-4 text-sm text-gray-500 dark:text-gray-400 font-medium">No transactions available to export.</p>
          )}
        </div>

        <div className="glass-card p-6 md:p-8">
          <div className="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-500/10 flex items-center justify-center text-purple-500 mb-6">
             <HiOutlineDocumentText className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Monthly Summary</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
            Download a PDF or detailed report of your current monthly performance, including category spending, budgets, and savings rate.
          </p>
          <button 
            disabled
            className="w-full sm:w-auto px-6 py-3 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-400 dark:text-gray-500 font-medium rounded-lg cursor-not-allowed flex items-center justify-center gap-2"
          >
            <HiOutlineDownload className="w-5 h-5" />
            Coming Soon
          </button>
        </div>
      </div>
    </div>
  );
};

export default Reports;

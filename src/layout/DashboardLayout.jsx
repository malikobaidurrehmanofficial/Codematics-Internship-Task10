import { Outlet, Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useFinance } from '../context/FinanceContext';
import { 
  HiOutlineHome, 
  HiOutlineCreditCard, 
  HiOutlineChartPie, 
  HiOutlinePresentationChartLine, 
  HiOutlineDocumentReport, 
  HiOutlineCog,
  HiOutlineMenuAlt2,
  HiOutlineMoon,
  HiOutlineSun,
  HiOutlineSearch,
  HiOutlineBell,
  HiOutlineReply,
} from 'react-icons/hi';
import { HiArrowUturnLeft, HiArrowUturnRight } from 'react-icons/hi2';
import { useState } from 'react';
import AddTransactionModal from '../components/dashboard/AddTransactionModal';
import logo from "/logo.png";

const DashboardLayout = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const { canUndo, canRedo, undo, redo } = useFinance();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: HiOutlineHome },
    { name: 'Transactions', href: '/transactions', icon: HiOutlineCreditCard },
    { name: 'Budgets', href: '/budgets', icon: HiOutlineChartPie },
    { name: 'Analytics', href: '/analytics', icon: HiOutlinePresentationChartLine },
    { name: 'Reports', href: '/reports', icon: HiOutlineDocumentReport },
    { name: 'Settings', href: '/settings', icon: HiOutlineCog },
  ];

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-slate-950 flex">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-20 bg-black/60 lg:hidden" 
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-30 w-64 bg-white dark:bg-slate-900 border-r border-gray-200 dark:border-slate-800 transform transition-transform duration-300 lg:translate-x-0 lg:static lg:inset-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-16 flex items-center px-6 border-b border-gray-200 dark:border-slate-800">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="Flow Fund Logo" className="h-8 w-auto" />
            <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent font-poppins">Flow Fund</span>
          </Link>
        </div>
        
        <nav className="p-4 space-y-1">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 font-medium text-[0.9rem] ${
                  isActive 
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/25' 
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 hover:text-gray-900 dark:hover:text-gray-100'
                }`}
              >
                <item.icon className={`w-5 h-5 ${isActive ? 'text-white' : ''}`} />
                {item.name}
              </Link>
            )
          })}
        </nav>

        {/* Sidebar footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-100 dark:border-slate-800">
          <div className="glass-card p-4 text-center">
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Keyboard Shortcuts</p>
            <div className="flex justify-center gap-3 text-xs text-gray-400">
              <span className="px-1.5 py-0.5 bg-gray-100 dark:bg-slate-800 rounded font-mono">Ctrl+Z</span>
              <span>Undo</span>
            </div>
            <div className="flex justify-center gap-3 text-xs text-gray-400 mt-1">
              <span className="px-1.5 py-0.5 bg-gray-100 dark:bg-slate-800 rounded font-mono">Ctrl+Y</span>
              <span>Redo</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="h-16 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 flex items-center justify-between px-4 sm:px-6 lg:px-8 z-10 sticky top-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="p-2 -ml-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 lg:hidden rounded-lg"
            >
              <HiOutlineMenuAlt2 className="w-6 h-6" />
            </button>
            <div className="hidden md:flex relative max-w-md w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <HiOutlineSearch className="w-5 h-5 text-gray-400" />
              </div>
              <input 
                type="text" 
                placeholder="Search globally..." 
                className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-slate-800 border border-transparent rounded-xl text-sm text-gray-900 dark:text-gray-100 focus:bg-white dark:focus:bg-slate-700 focus:border-indigo-300 dark:focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Undo / Redo buttons */}
            <button 
              onClick={undo}
              disabled={!canUndo}
              title="Undo (Ctrl+Z)"
              className="p-2 rounded-lg transition-all disabled:opacity-30 disabled:cursor-not-allowed text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800"
            >
              <HiArrowUturnLeft className="w-4 h-4" />
            </button>
            <button 
              onClick={redo}
              disabled={!canRedo}
              title="Redo (Ctrl+Y)"
              className="p-2 rounded-lg transition-all disabled:opacity-30 disabled:cursor-not-allowed text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800"
            >
              <HiArrowUturnRight className="w-4 h-4" />
            </button>

            <div className="w-px h-6 bg-gray-200 dark:bg-slate-700 mx-1 hidden sm:block"></div>

            <button 
              onClick={() => setIsModalOpen(true)}
              className="hidden sm:block px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition-all shadow-md shadow-indigo-500/25 hover:-translate-y-0.5 active:translate-y-0"
            >
              + New Transaction
            </button>
            
            <button 
              onClick={toggleTheme}
              className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-800 transition-all"
            >
              {isDarkMode ? <HiOutlineSun className="w-5 h-5" /> : <HiOutlineMoon className="w-5 h-5" />}
            </button>
            
            <button className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-800 transition-all relative">
              <HiOutlineBell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
            </button>
            <Link to="/settings" className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-800 transition-all">
              <HiOutlineCog className="w-5 h-5" />
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>

      <AddTransactionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
};

export default DashboardLayout;

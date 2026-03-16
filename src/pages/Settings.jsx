import { useTheme } from '../context/ThemeContext';
import { HiOutlineUser, HiOutlineMoon, HiOutlineSun, HiOutlineBell, HiOutlineShieldCheck, HiOutlineAdjustments } from 'react-icons/hi';
import { useState } from 'react';

const Settings = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
        <h1 className="text-2xl font-bold font-poppins text-gray-900 dark:text-white">Settings</h1>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
         {/* Sidebar navigation for settings could go here, but for simplicity we stack them */}
         <div className="md:col-span-3 space-y-6">
            
            {/* Preferences */}
            <div className="glass-card overflow-hidden">
               <div className="p-6 border-b border-gray-100 dark:border-slate-700 font-bold text-gray-900 dark:text-white flex items-center gap-2">
                 <HiOutlineAdjustments className="w-5 h-5 text-primary" /> App Preferences
               </div>
               <div className="p-6 space-y-6">
                  <div className="flex items-center justify-between">
                     <div>
                        <h4 className="font-medium text-gray-900 dark:text-white flex items-center gap-2">
                           {isDarkMode ? <HiOutlineMoon className="w-5 h-5" /> : <HiOutlineSun className="w-5 h-5" />} 
                           Theme Preference
                        </h4>
                        <p className="text-sm text-gray-500 mt-1">Switch between light and dark mode</p>
                     </div>
                     <button 
                       onClick={toggleTheme}
                       className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${isDarkMode ? 'bg-primary' : 'bg-gray-300 dark:bg-slate-600'}`}
                     >
                       <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isDarkMode ? 'translate-x-6' : 'translate-x-1'}`} />
                     </button>
                  </div>

                  <div className="w-full h-px bg-gray-100 dark:bg-slate-700"></div>

                  <div className="flex items-center justify-between">
                     <div>
                        <h4 className="font-medium text-gray-900 dark:text-white flex items-center gap-2">
                           <HiOutlineBell className="w-5 h-5" /> Notifications
                        </h4>
                        <p className="text-sm text-gray-500 mt-1">Receive alerts for budget limits and weekly summaries</p>
                     </div>
                     <button 
                       onClick={() => setNotifications(!notifications)}
                       className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${notifications ? 'bg-primary' : 'bg-gray-300 dark:bg-slate-600'}`}
                     >
                       <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${notifications ? 'translate-x-6' : 'translate-x-1'}`} />
                     </button>
                  </div>
               </div>
            </div>

            {/* Security */}
            <div className="glass-card overflow-hidden border-danger/20">
               <div className="p-6 border-b border-gray-100 dark:border-slate-700 font-bold text-gray-900 dark:text-white flex items-center gap-2">
                 <HiOutlineShieldCheck className="w-5 h-5 text-danger" /> Security & Data
               </div>
               <div className="p-6 space-y-4 shadow-sm">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">You can download all your data or permanently delete your account here. These actions cannot be undone.</p>
                  <div className="flex gap-4">
                     <button className="px-4 py-2 border border-blue-200 text-blue-600 hover:bg-blue-50 dark:border-blue-900 dark:text-blue-400 dark:hover:bg-slate-800 font-medium rounded-lg transition-colors">
                        Export All Data
                     </button>
                     <button className="px-4 py-2 border border-red-200 text-red-600 hover:bg-red-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-slate-800 font-medium rounded-lg transition-colors">
                        Delete Account
                     </button>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Settings;

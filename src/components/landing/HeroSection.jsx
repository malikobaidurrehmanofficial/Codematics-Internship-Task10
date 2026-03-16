import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiArrowRight, HiOutlinePlay } from 'react-icons/hi';

const HeroSection = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
        <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse dark:opacity-20 dark:mix-blend-normal"></div>
        <div className="absolute top-1/3 -right-1/4 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse dark:opacity-20 dark:mix-blend-normal" style={{ animationDelay: '2s' }}></div>
        <div className="absolute -bottom-8 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse dark:opacity-20 dark:mix-blend-normal" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary dark:bg-primary/20 dark:text-blue-400 text-sm font-medium mb-6">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
              The Next Generation of Finance
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-gray-900 dark:text-white mb-6 font-poppins leading-tight">
              Take Control of Your Money with <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">Intelligent Finance Tracking</span>
            </h1>
            <p className="text-lg lg:text-xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed max-w-lg">
              Track expenses, manage budgets, and visualize financial habits in one powerful dashboard built for modern living.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/dashboard"
                className="inline-flex justify-center items-center gap-2 px-8 py-4 bg-primary hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-xl shadow-primary/25 transition-all hover:-translate-y-1"
              >
                Start Tracking
                <HiArrowRight className="w-5 h-5" />
              </Link>
              <a 
                href="#demo"
                className="inline-flex justify-center items-center gap-2 px-8 py-4 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700 text-gray-900 dark:text-white font-semibold rounded-xl transition-all hover:-translate-y-1"
              >
                <HiOutlinePlay className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                View Demo
              </a>
            </div>
            
            <div className="mt-10 flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex gap-1 text-amber-400">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <div>
                <span className="font-semibold text-gray-900 dark:text-gray-200">10,000+</span> users already managing finances smarter.
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:h-[600px] flex items-center justify-center pointer-events-none mt-12 lg:mt-0"
          >
            {/* Dashboard Mockup - Main Body */}
            <div className="relative w-full max-w-lg bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-slate-700 overflow-hidden transform md:rotate-2 lg:rotate-3 transition-transform hover:rotate-0 duration-500">
              
              <div className="h-10 border-b border-gray-100 dark:border-slate-700 bg-gray-50/50 dark:bg-slate-900/50 flex items-center px-4 gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <div className="text-sm text-gray-400 font-medium">Total Balance</div>
                    <div className="text-3xl font-bold text-gray-900 dark:text-white mt-1">$12,450.00</div>
                  </div>
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                    FF
                  </div>
                </div>
                
                {/* Fake Chart */}
                <div className="h-32 mb-6 flex items-end gap-2 justify-between">
                  {Array.from({length: 12}).map((_, i) => (
                    <motion.div 
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${Math.max(20, Math.random() * 100)}%` }}
                      transition={{ duration: 1, delay: 0.5 + (i * 0.1) }}
                      className="w-full bg-gradient-to-t from-primary/80 to-primary/20 rounded-t-sm"
                    ></motion.div>
                  ))}
                </div>
                
                {/* Fake Transactions */}
                <div className="space-y-4">
                  <div className="text-sm font-semibold text-gray-900 dark:text-white">Recent Transactions</div>
                  {[1, 2, 3].map(i => (
                    <div key={i} className="flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-slate-700 flex items-center justify-center text-xl">🛒</div>
                        <div>
                          <div className="text-sm font-medium text-gray-900 dark:text-white">Groceries</div>
                          <div className="text-xs text-gray-500">Today, 2:45 PM</div>
                        </div>
                      </div>
                      <div className="text-sm font-medium font-semibold text-red-500 dark:text-red-400">-$85.00</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -right-2 md:-right-6 top-1/4 glass-card p-4 rounded-xl shadow-xl flex items-center gap-4 bg-white/90 dark:bg-slate-800/90"
            >
              <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                <HiOutlinePlay className="w-5 h-5 -rotate-90" />
              </div>
              <div>
                <div className="text-xs text-gray-500 font-medium">Incoming</div>
                <div className="text-lg font-bold text-green-500">+$2,400</div>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute -left-2 md:-left-6 bottom-1/4 glass-card p-4 flex flex-col gap-2 rounded-xl shadow-xl bg-white/90 dark:bg-slate-800/90"
            >
              <div className="text-xs text-gray-500 font-medium">Monthly Budget</div>
              <div className="flex justify-between items-end gap-6">
                <div className="text-sm font-bold text-gray-900 dark:text-white">75% Used</div>
                <div className="text-xs text-gray-400">of $3,000</div>
              </div>
              <div className="w-40 h-2 bg-gray-100 dark:bg-slate-700 rounded-full overflow-hidden">
                <div className="w-3/4 h-full bg-amber-500 rounded-full"></div>
              </div>
            </motion.div>
            
            <motion.div 
               animate={{ y: [0, 10, 0], rotate: [0, -2, 0] }}
               transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 2 }}
               className="absolute top-1/2 -left-10 md:-left-16 glass-card p-3 rounded-2xl shadow-lg bg-white/95 dark:bg-slate-800/95 flex items-center justify-center -rotate-3"
            >
               <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500 font-bold text-xs">
                 +
               </div>
            </motion.div>
            
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

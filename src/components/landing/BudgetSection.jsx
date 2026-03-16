import { motion } from 'framer-motion';

const BudgetSection = () => {
  const budgets = [
    { name: "Housing", used: 1200, limit: 1500, color: "bg-green-500" },
    { name: "Food", used: 450, limit: 500, color: "bg-amber-500" },
    { name: "Transport", used: 180, limit: 200, color: "bg-red-500" },
    { name: "Entertainment", used: 120, limit: 300, color: "bg-primary" },
  ];

  return (
    <section className="py-24 bg-gray-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <div className="glass-card p-6 md:p-8 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-xl space-y-8 bg-white/80 dark:bg-slate-800/80">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Monthly Budgets</h3>
              {budgets.map((budget, idx) => {
                const percent = Math.min(100, Math.round((budget.used / budget.limit) * 100));
                return (
                  <div key={idx} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-gray-700 dark:text-gray-300">{budget.name}</span>
                      <span className="text-gray-500 dark:text-gray-400">
                        <span className="font-semibold text-gray-900 dark:text-white">${budget.used}</span> / ${budget.limit}
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${percent}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + idx * 0.1 }}
                        className={`h-full ${budget.color} rounded-full`}
                      ></motion.div>
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 font-poppins">
              Stay strictly within your limits.
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
              Set custom budgets for any category. Flow Fund visualizes your pacing so you know exactly when to pull back and when you have room to spend.
            </p>
            <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
               <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300"><span className="w-3 h-3 rounded-full bg-green-500"></span> On track</div>
               <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300"><span className="w-3 h-3 rounded-full bg-amber-500"></span> Near limit</div>
               <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300"><span className="w-3 h-3 rounded-full bg-red-500"></span> Over limit</div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default BudgetSection;

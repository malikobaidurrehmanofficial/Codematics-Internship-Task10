import { motion } from 'framer-motion';

const DashboardShowcase = () => {
  return (
    <section id="dashboard" className="py-24 bg-gray-900 overflow-hidden relative">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-700 via-slate-900 to-black"></div>
      
      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-64 bg-primary/30 blur-[100px] rounded-[100%] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-poppins">
            A beautiful, intuitive interface.
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-16">
            Everything is just a click away. We built Flow Fund to be as frictionless as possible, so you actually want to use it every day.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto max-w-5xl"
        >
          <div className="relative rounded-2xl md:rounded-[2rem] border border-gray-700/50 bg-slate-800 shadow-2xl overflow-hidden p-2 md:p-4 group">
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" 
              alt="Dashboard App" 
              className="w-full h-auto rounded-xl md:rounded-2xl border border-gray-700/50"
            />

            <div className="absolute inset-0 bg-gray-900/10 group-hover:bg-transparent transition-colors duration-500 pointer-events-none"></div>

            {/* Callout Pins */}
            <motion.div 
               animate={{ scale: [1, 1.2, 1] }} 
               transition={{ repeat: Infinity, duration: 2 }}
               className="absolute top-[30%] left-[20%] w-6 h-6 bg-primary rounded-full border-4 border-slate-800 shadow-lg cursor-pointer"
            >
               <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-white text-gray-900 text-xs font-bold px-3 py-1 rounded shadow-lg whitespace-nowrap opacity-0 md:opacity-100 transition-opacity">
                 Spending Chart
               </div>
            </motion.div>

            <motion.div 
               animate={{ scale: [1, 1.2, 1] }} 
               transition={{ repeat: Infinity, duration: 2, delay: 1 }}
               className="absolute top-[60%] right-[30%] w-6 h-6 bg-green-500 rounded-full border-4 border-slate-800 shadow-lg cursor-pointer"
            >
               <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-white text-gray-900 text-xs font-bold px-3 py-1 rounded shadow-lg whitespace-nowrap opacity-0 md:opacity-100 transition-opacity">
                 Recent Transactions
               </div>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DashboardShowcase;

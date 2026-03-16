import { motion } from 'framer-motion';
import { HiOutlineCheckCircle } from 'react-icons/hi';

const SolutionSection = () => {
  const features = [
    "Real-time expense tracking",
    "Smart budget management",
    "Deep financial analytics",
    "Actionable visual reports"
  ];

  return (
    <section className="py-24 bg-gray-50 dark:bg-slate-900/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1 relative"
          >
            {/* Soft background glow */}
            <div className="absolute inset-0 bg-primary/10 dark:bg-primary/5 blur-3xl rounded-full"></div>
            
            <div className="relative glass-card p-2 rounded-2xl overflow-hidden border border-gray-200/50 dark:border-slate-700 shadow-2xl">
               <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" 
                  alt="Dashboard Data Visualization" 
                  className="w-full h-auto rounded-xl shadow-inner opacity-90 hover:opacity-100 transition-opacity"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent flex items-end p-6 rounded-2xl">
                 <div className="glass-card px-4 py-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-lg flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></span>
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">Live Data Synchronization</span>
                 </div>
               </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-6 font-poppins leading-tight">
              One dashboard for <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">complete financial clarity.</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
              Flow Fund eliminates the guesswork. By bringing all your financial data into a single, beautifully designed interface, we make it effortless to understand your money.
            </p>

            <ul className="space-y-4 mb-10">
              {features.map((feature, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + (index * 0.1) }}
                  className="flex items-center gap-3"
                >
                  <HiOutlineCheckCircle className="w-6 h-6 text-success shrink-0" />
                  <span className="text-gray-800 dark:text-gray-200 font-medium text-lg">{feature}</span>
                </motion.li>
              ))}
            </ul>

            <button className="px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-semibold rounded-xl shadow-lg transition-transform hover:-translate-y-1">
              Explore Features
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;

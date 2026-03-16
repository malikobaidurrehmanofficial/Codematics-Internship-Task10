import { motion } from 'framer-motion';
import { HiOutlineLightBulb, HiOutlineEye, HiOutlineAdjustments, HiOutlineTrendingUp } from 'react-icons/hi';

const Benefits = () => {
  const benefits = [
    {
      title: "Understand spending habits",
      desc: "Spot trends instantly and know exactly where your money goes.",
      icon: <HiOutlineEye className="w-6 h-6 text-primary" />
    },
    {
      title: "Stay financially aware",
      desc: "Get real-time updates and never get caught off guard.",
      icon: <HiOutlineLightBulb className="w-6 h-6 text-amber-500" />
    },
    {
      title: "Control monthly budgets",
      desc: "Set limits that actually work for your lifestyle.",
      icon: <HiOutlineAdjustments className="w-6 h-6 text-green-500" />
    },
    {
      title: "Make smarter decisions",
      desc: "Use your data to build wealth and secure your future.",
      icon: <HiOutlineTrendingUp className="w-6 h-6 text-purple-500" />
    }
  ];

  return (
    <section id="benefits" className="py-24 bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-16 font-poppins"
        >
          Why choose Flow Fund?
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-6 flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300 bg-white/50 dark:bg-slate-800/50"
            >
              <div className="w-14 h-14 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center mb-4 border border-gray-100 dark:border-slate-700 shadow-sm">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{benefit.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;

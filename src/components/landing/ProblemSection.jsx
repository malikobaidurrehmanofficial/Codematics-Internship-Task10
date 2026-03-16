import { motion } from 'framer-motion';
import { HiOutlineExclamationCircle, HiOutlineClock, HiOutlineDocumentSearch } from 'react-icons/hi';

const ProblemSection = () => {
  const problems = [
    {
      title: "People lose track of spending",
      description: "With multiple cards and accounts, it's easy to lose sight of where your money actually goes each month.",
      icon: <HiOutlineExclamationCircle className="w-8 h-8 text-amber-500" />,
      bg: "bg-amber-50 dark:bg-amber-500/10"
    },
    {
      title: "Budgets are hard to manage",
      description: "Spreadsheets are tedious and manual tracking takes too much time in our fast-paced lives.",
      icon: <HiOutlineClock className="w-8 h-8 text-blue-500" />,
      bg: "bg-blue-50 dark:bg-blue-500/10"
    },
    {
      title: "Financial data is scattered",
      description: "Without a centralized view, you can't make informed decisions about your financial future.",
      icon: <HiOutlineDocumentSearch className="w-8 h-8 text-purple-500" />,
      bg: "bg-purple-50 dark:bg-purple-500/10"
    }
  ];

  return (
    <section className="py-24 bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6 font-poppins"
          >
            Why is managing money so <span className="text-primary relative inline-block">
              difficult?
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary opacity-30" viewBox="0 0 100 20" preserveAspectRatio="none">
                <path d="M0,10 Q50,20 100,10" fill="none" stroke="currentColor" strokeWidth="4" />
              </svg>
            </span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 dark:text-gray-400"
          >
            Traditional methods fail because they rely on manual effort and disjointed systems.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="glass-card p-8 hover:shadow-xl transition-shadow border border-gray-100 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 relative overflow-hidden group"
            >
              <div className={`w-16 h-16 rounded-2xl ${problem.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {problem.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{problem.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;

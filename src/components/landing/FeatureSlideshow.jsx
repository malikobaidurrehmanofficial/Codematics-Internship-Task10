import { motion } from 'framer-motion';
import { HiOutlineCreditCard, HiOutlineChartPie, HiOutlineTrendingUp, HiOutlineLightBulb, HiOutlineSearch } from 'react-icons/hi';

const FeatureSlideshow = () => {
  const features = [
    {
      title: "Expense Tracker",
      description: "Quickly log and categorize every expense. Never wonder where your money went again.",
      icon: <HiOutlineCreditCard className="w-6 h-6" />,
      color: "text-blue-500",
      bg: "bg-blue-50 dark:bg-blue-500/10"
    },
    {
      title: "Spending Analytics",
      description: "Understand your habits with deep, interactive charts that explain your spending patterns.",
      icon: <HiOutlineTrendingUp className="w-6 h-6" />,
      color: "text-purple-500",
      bg: "bg-purple-50 dark:bg-purple-500/10"
    },
    {
      title: "Budget Control",
      description: "Set limits on categories and get warned before you overspend. Stay on track effortlessly.",
      icon: <HiOutlineChartPie className="w-6 h-6" />,
      color: "text-amber-500",
      bg: "bg-amber-50 dark:bg-amber-500/10"
    },
    {
      title: "Category Insights",
      description: "See automatically generated insights on which areas of your life cost the most.",
      icon: <HiOutlineLightBulb className="w-6 h-6" />,
      color: "text-green-500",
      bg: "bg-green-50 dark:bg-green-500/10"
    },
    {
      title: "Smart Search",
      description: "Find any past transaction instantly with powerful, debounced global search.",
      icon: <HiOutlineSearch className="w-6 h-6" />,
      color: "text-rose-500",
      bg: "bg-rose-50 dark:bg-rose-500/10"
    }
  ];

  return (
    <section id="features" className="py-24 bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 font-poppins">
            Everything you need to succeed financially
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            A comprehensive suite of tools designed to help you save more and stress less.
          </p>
        </div>

        <div className="space-y-32">
          {/* Feature 1: Image Left, Text Right */}
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative order-2 lg:order-1"
            >
              <div className="absolute -inset-4 bg-blue-500/10 blur-2xl rounded-[3rem]"></div>
              <img 
                src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1000&auto=format&fit=crop" 
                alt="Expense Tracking" 
                className="relative rounded-[2rem] shadow-2xl border border-gray-200/50 dark:border-slate-700 w-full object-cover aspect-[4/3]"
              />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="order-1 lg:order-2"
            >
              <div className={`w-16 h-16 rounded-2xl ${features[0].bg} flex items-center justify-center mb-8 shadow-sm`}>
                <div className={features[0].color}>{features[0].icon}</div>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">{features[0].title}</h3>
              <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                {features[0].description} Log your daily purchases in seconds and categorize them effortlessly to see exactly where your hard-earned money is going.
              </p>
            </motion.div>
          </div>

          {/* Feature 2: Text Left, Image Right */}
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <div className={`w-16 h-16 rounded-2xl ${features[1].bg} flex items-center justify-center mb-8 shadow-sm`}>
                <div className={features[1].color}>{features[1].icon}</div>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">{features[1].title}</h3>
              <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                {features[1].description} Watch your financial health improve month over month with beautiful, interactive visualizations.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-purple-500/10 blur-2xl rounded-[3rem]"></div>
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&auto=format&fit=crop" 
                alt="Spending Analytics" 
                className="relative rounded-[2rem] shadow-2xl border border-gray-200/50 dark:border-slate-700 w-full object-cover aspect-[4/3]"
              />
            </motion.div>
          </div>

          {/* Features 3, 4, 5: Centered Grid */}
          <div className="pt-24 mt-24 border-t border-gray-100 dark:border-slate-800/80">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">But wait, there's more</h3>
              <p className="text-lg text-gray-600 dark:text-gray-400">Everything you need to automate your financial life.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {features.slice(2).map((feature, index) => (
                <motion.div 
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="glass-card p-8 text-center flex flex-col items-center hover:-translate-y-2 transition-transform duration-300"
                >
                  <div className={`w-16 h-16 rounded-2xl ${feature.bg} flex items-center justify-center mb-6 shadow-sm`}>
                    <div className={feature.color}>{feature.icon}</div>
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{feature.title}</h4>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed min-h-[5rem]">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureSlideshow;

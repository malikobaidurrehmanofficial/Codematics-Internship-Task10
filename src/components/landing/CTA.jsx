import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi';

const CTA = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-primary to-purple-800 -z-10"></div>
      
      {/* Abstract geometric shapes */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] bg-indigo-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[600px] h-[600px] bg-purple-500/20 rounded-full blur-3xl"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 font-poppins leading-tight">
            Start managing your finances smarter today.
          </h2>
          <p className="text-xl text-indigo-100/80 mb-10 max-w-2xl mx-auto">
            Join thousands of users who have already taken control of their financial future.
          </p>
          <Link 
            to="/dashboard"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary hover:bg-gray-50 font-bold rounded-xl shadow-2xl transition-all hover:-translate-y-1"
          >
            Launch Dashboard
            <HiArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;

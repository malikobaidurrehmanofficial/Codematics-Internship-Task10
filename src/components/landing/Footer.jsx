import { Link } from 'react-router-dom';
import { HiOutlineMail } from 'react-icons/hi';
import { FaGithub, FaTwitter, FaLinkedin } from 'react-icons/fa';
import logo from "/logo.png";

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-800 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <img src={logo} alt="Logo" className="w-9 h-9" />
              <span className="text-xl font-bold font-poppins text-gray-900 dark:text-white">Flow Fund</span>
            </Link>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-8 max-w-xs leading-relaxed">
              Take control of your money with intelligent finance tracking and beautiful visualizations.
            </p>
            <div className="flex gap-4">
              <a href="https://x.com/_MORofficial" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-100 dark:bg-slate-800 rounded-xl flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 hover:text-indigo-600 dark:hover:text-indigo-400 hover:scale-110 hover:-translate-y-0.5 transition-all duration-200">
                <FaTwitter size={18} />
              </a>
              <a href="https://github.com/malikobaidurrehmanofficial" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-100 dark:bg-slate-800 rounded-xl flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-slate-700 hover:text-gray-900 dark:hover:text-white hover:scale-110 hover:-translate-y-0.5 transition-all duration-200">
                <FaGithub size={18} />
              </a>
              <a href="https://www.linkedin.com/in/malik-obaid-ur-rehman-522703280/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-100 dark:bg-slate-800 rounded-xl flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-blue-50 dark:hover:bg-blue-500/10 hover:text-blue-600 dark:hover:text-blue-400 hover:scale-110 hover:-translate-y-0.5 transition-all duration-200">
                <FaLinkedin size={18} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-5 text-sm uppercase tracking-wider">Product</h4>
            <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
              <li><a href="#features" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Features</a></li>
              <li><a href="#dashboard" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Dashboard UI</a></li>
              <li><a href="#benefits" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Benefits</a></li>
              <li><Link to="/dashboard" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">App Demo</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-5 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
              <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-5 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3 text-sm text-gray-500 dark:text-gray-400">
              <li className="flex items-center gap-2">
                <HiOutlineMail className="w-5 h-5" />
                <a href="mailto:hello@flowfund.com" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">hello@flowfund.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500 dark:text-gray-500">
            &copy; {new Date().getFullYear()} Flow Fund. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500 dark:text-gray-500">
            <a href="#" className="hover:text-gray-600 dark:hover:text-gray-300 transition-colors">Privacy</a>
            <a href="#" className="hover:text-gray-600 dark:hover:text-gray-300 transition-colors">Terms</a>
            <a href="#" className="hover:text-gray-600 dark:hover:text-gray-300 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

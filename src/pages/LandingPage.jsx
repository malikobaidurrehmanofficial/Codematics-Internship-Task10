import Navbar from '../components/landing/Navbar';
import HeroSection from '../components/landing/HeroSection';
import ProblemSection from '../components/landing/ProblemSection';
import SolutionSection from '../components/landing/SolutionSection';
import FeatureSlideshow from '../components/landing/FeatureSlideshow';
import DashboardShowcase from '../components/landing/DashboardShowcase';
import DataVisualization from '../components/landing/DataVisualization';
import BudgetSection from '../components/landing/BudgetSection';
import Benefits from '../components/landing/Benefits';
import CTA from '../components/landing/CTA';
import Footer from '../components/landing/Footer';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-gray-900 dark:text-gray-100 overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <FeatureSlideshow />
      <DashboardShowcase />
      <DataVisualization />
      <BudgetSection />
      <Benefits />
      <CTA />
      <Footer />
    </div>
  );
};

export default LandingPage;

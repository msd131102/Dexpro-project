import React from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import RevenueProblems from '../components/RevenueProblems';
import RevenueFramework from '../components/RevenueFramework';
import GrowthCalculator from '../components/GrowthCalculator';
import RevenueInfrastructure from '../components/RevenueInfrastructure';
import BusinessFit from '../components/BusinessFit';
import ProcessTimeline from '../components/ProcessTimeline';
import FounderMessage from '../components/FounderMessage';
import ApplicationForm from '../components/ApplicationForm';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="min-h-screen bg-dark">
      <Navbar />
      <HeroSection />
      <RevenueProblems />
      <RevenueFramework />
      <GrowthCalculator />
      <RevenueInfrastructure />
      <BusinessFit />
      <ProcessTimeline />
      <FounderMessage />
      <ApplicationForm />
      <Footer />
    </div>
  );
};

export default Home;

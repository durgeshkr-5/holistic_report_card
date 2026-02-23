import React from "react";
import Navigation from "./components/Navigation";
import HeroSection from "./components/HeroSection";
import HPCStages from "./components/HPCStages";
import HPCFeatures from "./components/HPCFeatures";
import HPCDemo from "./components/HPCDemo";
import FAQ from "./components/FAQ";
import AboutHPC from "./components/AboutHPC";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import "./styles.scss";

const HolisticReportCard = () => {
  return (
    <div className="hpc-page">
      <Navigation />
      <HeroSection />
      <AboutHPC />
      <HPCStages />
      <HPCFeatures />
      <HPCDemo />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
};

export default HolisticReportCard;
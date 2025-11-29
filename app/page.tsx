import React from "react";
import Topbar from "./(components)/top-bar";
import HeroSection from "./(components)/hero-section";
import ProductSection from "./(components)/product-section";
import LatestReport from "./(components)/latest-report";

const Home = () => {
  return (
    <>
      <Topbar />
      <HeroSection />
      <ProductSection/>
      <LatestReport/>
    </>
  );
};

export default Home;

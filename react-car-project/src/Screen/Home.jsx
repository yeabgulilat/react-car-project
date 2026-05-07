// import { Link } from "react-router";

// import { useState } from "react";
import NavBar from "../Components/NavigationBar";
import Hero from "../Components/HeroSection";
import Category from "../Components/Category";
import MostSearchedCars from "../Components/MostSearchedCars";
import InfoSection from "../Components/InfoSection";
import Footer from "../Components/Footer";
function Home() {
  return (
    <>
      <NavBar />
      <Hero />
      <Category />
      <MostSearchedCars />
      <InfoSection />
      <Footer />
    </>
  );
}

export default Home;

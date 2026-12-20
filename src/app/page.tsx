import React from 'react';
import Hero from './components/hero';
import FeaturedProducts from './components/FeaturedProducts';
import AboutUs from './components/AboutUs';
import FloatingContact from './components/FloatingContact';

const Home = () => {
  return (
    <div>
      <Hero/>
      <FeaturedProducts/>
      <AboutUs/>
      <FloatingContact/>
    </div>
  );
};

export default Home;
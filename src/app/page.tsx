import React from 'react';
import Hero from './components/hero';
import Footer from './components/footer';
import FeaturedProducts from './components/FeaturedProducts';
import AboutUs from './components/AboutUs';

const Home = () => {
  return (
    <div>
      <Hero/>
      <FeaturedProducts/>
      <AboutUs/>
    </div>
  );
};

export default Home;
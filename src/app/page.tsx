import React from 'react';
import Hero from './components/hero';
import Footer from './components/footer';
import FeaturedProducts from './components/FeaturedProducts';

const Home = () => {
  return (
    <div>
      <Hero/>
      <FeaturedProducts/>
      <Footer/>
    </div>
  );
};

export default Home;
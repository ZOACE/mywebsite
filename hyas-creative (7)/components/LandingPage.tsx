import React from 'react';
import Hero from './Hero';
import Services from './Services';
import Team from './Team';
import Success from './Success';
import Contact from './Contact';

const LandingPage: React.FC = () => {
  return (
    <>
      <Hero />
      <Services />
      <Team />
      <Success />
      <Contact />
    </>
  );
};

export default LandingPage;
import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/sections/Hero';
import Challenge from './components/sections/Challenge';
import Introduction from './components/sections/Introduction';
import Features from './components/sections/Features';
import Advantages from './components/sections/Advantages';
import Sustainability from './components/sections/Sustainability';
import Partners from './components/sections/Partners';
import Tokenomics from './components/sections/Tokenomics';
import Community from './components/sections/Community';
import FAQ from './components/sections/FAQ';
import Footer from './components/Footer';
import './styles/animations.css';

function App() {
  useEffect(() => {
    // Update document title
    document.title = 'Green Investment Group';
    
    // Get the favicon element
    const favicon = document.querySelector("link[rel='icon']");
    if (favicon) {
      // Change favicon to use the GIG logo
      favicon.setAttribute('href', '/GIG final-01.png');
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const href = this.getAttribute('href');
        if (!href || href === '#') return;
        
        const targetElement = document.querySelector(href);
        if (!targetElement) return;
        
        window.scrollTo({
          top: targetElement.offsetTop,
          behavior: 'smooth'
        });
      });
    });
  }, []);
  
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Challenge />
      <Introduction />
      <Features />
      <Advantages />
      <Sustainability />
      <Partners />
      <Tokenomics />
      <Community />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Connectivity from './components/Connectivity';
import Health from './components/Health';
import Specs from './components/Specs';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import MobileNav from './components/MobileNav';

function App() {
  return (
    <div className="min-h-screen bg-background text-on-background">
      <Navbar />
      <main>
        <Hero />
        <Connectivity />
        <Health />
        <Specs />
        <Pricing />
      </main>
      <Footer />
      <MobileNav />
    </div>
  );
}

export default App;

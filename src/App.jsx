import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Advisories from './components/Advisories';
import PGPKey from './components/PGPKey';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-zp-black flex flex-col font-mono selection:bg-zp-terminal selection:text-black">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Advisories />
        <PGPKey />
      </main>
      <Footer />
    </div>
  );
}

export default App;

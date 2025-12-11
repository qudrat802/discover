import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Destinations from './components/Destinations';
import Culture from './components/Culture';
import TravelTips from './components/TravelTips';
import Footer from './components/Footer';
import AIChat from './components/AIChat';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Destinations />
        <Culture />
        <TravelTips />
      </main>
      <Footer />
      <AIChat />
    </div>
  );
};

export default App;

import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://picsum.photos/id/1015/1920/1080"
          alt="Balochistan Landscape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black opacity-40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6 drop-shadow-lg">
          Explore <span className="text-baloch-sand">Balochistan</span>
        </h1>
        <p className="mt-4 text-lg sm:text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto font-light drop-shadow-md">
          Land of Mountains, Beaches & Culture. Discover the hidden gems of Pakistan's largest province.
        </p>
        <div className="mt-10">
          <a
            href="#destinations"
            className="inline-block px-8 py-4 border border-transparent text-base font-medium rounded-full text-white bg-baloch-teal hover:bg-teal-700 md:text-lg md:px-10 transition-transform transform hover:scale-105 shadow-xl"
          >
            Start Your Journey
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;

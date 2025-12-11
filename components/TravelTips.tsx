import React from 'react';
import { TRAVEL_TIPS } from '../constants';

const TravelTips: React.FC = () => {
  return (
    <section id="tips" className="py-20 bg-baloch-sand/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900">Essential Travel Tips</h2>
          <p className="mt-4 text-gray-600">Plan your trip wisely for a safe and memorable experience.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TRAVEL_TIPS.map((tip) => (
            <div key={tip.id} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">{tip.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{tip.title}</h3>
              <p className="text-gray-600">{tip.content}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TravelTips;

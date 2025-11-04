import React from 'react';

const statsData = [
    { value: '2.4M+', label: 'Tons CO2 Offset' },
    { value: '500+', label: 'Projects Verified' },
    { value: '15,000+', label: 'Users Engaged' },
    { value: '3,200+', label: 'Live Trades' },
];

const StatsBar = () => {
  return (
    <section className="bg-green-700 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {statsData.map(stat => (
            <div key={stat.label}>
              <p className="text-4xl font-bold">{stat.value}</p>
              <p className="text-green-200 mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsBar;

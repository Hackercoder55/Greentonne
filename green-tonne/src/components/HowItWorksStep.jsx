import React from 'react';

const HowItWorksStep = ({ icon, title, description }) => {
  return (
    <div className="flex flex-col items-center">
      <div className="text-6xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2 text-gray-900">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
};

export default HowItWorksStep;

import React from 'react';
import Globe from './Globe';

const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10">
      {/* Animated Globe */}
      <Globe />
      
      {/* Cyber Grid Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
        <div className="absolute inset-0 bg-cyber-grid opacity-20"></div>
      </div>
      
      {/* Animated Lines */}
      <div className="absolute inset-0">
        <div className="cyber-line cyber-line-1"></div>
        <div className="cyber-line cyber-line-2"></div>
        <div className="cyber-line cyber-line-3"></div>
      </div>
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gray-900/70"></div>
    </div>
  );
};

export default Background;
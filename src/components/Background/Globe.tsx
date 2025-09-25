import React from 'react';

const Globe: React.FC = () => {
  return (
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
      <div className="globe-container">
        <div className="globe">
          <div className="globe-inner">
            {/* Latitude lines */}
            {[...Array(8)].map((_, i) => (
              <div key={`lat-${i}`} className={`latitude-line lat-${i + 1}`}></div>
            ))}
            {/* Longitude lines */}
            {[...Array(12)].map((_, i) => (
              <div key={`lng-${i}`} className={`longitude-line lng-${i + 1}`}></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Globe;
import React, { useState } from 'react';
import { MapPin, Shield, Plus, Minus, Search, Filter, Guitar as Hospital, Car } from 'lucide-react';

const SafetyMap: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const safetyAreas = [
    { id: 1, name: 'Central Park Area', score: 95, color: 'green' },
    { id: 2, name: 'Times Square', score: 72, color: 'yellow' },
    { id: 3, name: 'Financial District', score: 88, color: 'green' },
    { id: 4, name: 'Brooklyn Heights', score: 65, color: 'yellow' },
  ];

  const emergencyServices = [
    { 
      id: 1, 
      type: 'hospital', 
      name: 'Mount Sinai Hospital', 
      address: '1468 Madison Ave, NY 10029',
      distance: '0.3 miles',
      phone: '+1-212-241-6500'
    },
    { 
      id: 2, 
      type: 'police', 
      name: 'NYPD 19th Precinct', 
      address: '153 E 67th St, NY 10065',
      distance: '0.5 miles',
      phone: '+1-212-452-0600'
    },
    { 
      id: 3, 
      type: 'hospital', 
      name: 'NewYork-Presbyterian', 
      address: '525 E 68th St, NY 10065',
      distance: '0.7 miles',
      phone: '+1-212-746-5454'
    },
  ];

  const filteredServices = emergencyServices.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || service.type === filterType;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Safety Map</h2>
        <p className="text-blue-300">Area safety scores and emergency services</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Safety Map */}
        <div className="lg:col-span-2 cyber-card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Area Safety Scores</h3>
            <div className="flex items-center space-x-2">
              <button className="p-2 bg-gray-800 rounded-lg text-gray-400 hover:text-white">
                <Plus className="w-4 h-4" />
              </button>
              <button className="p-2 bg-gray-800 rounded-lg text-gray-400 hover:text-white">
                <Minus className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div className="bg-gray-800/50 rounded-lg h-96 flex items-center justify-center border border-blue-500/20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-green-900/10 to-blue-900/10"></div>
            <div className="text-center relative z-10">
              <Shield className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <p className="text-gray-400">Interactive Safety Map</p>
              <p className="text-sm text-blue-300 mt-2">Color-coded safety zones</p>
            </div>
            
            {/* Mock safety zones */}
            <div className="absolute top-1/4 left-1/4 w-16 h-16 bg-green-500/30 rounded-full border-2 border-green-500 flex items-center justify-center">
              <span className="text-green-400 font-bold text-xs">95</span>
            </div>
            <div className="absolute top-1/3 right-1/4 w-12 h-12 bg-yellow-500/30 rounded-full border-2 border-yellow-500 flex items-center justify-center">
              <span className="text-yellow-400 font-bold text-xs">72</span>
            </div>
            <div className="absolute bottom-1/3 left-1/3 w-14 h-14 bg-green-500/30 rounded-full border-2 border-green-500 flex items-center justify-center">
              <span className="text-green-400 font-bold text-xs">88</span>
            </div>
          </div>

          {/* Safety Score Legend */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            {safetyAreas.map((area) => (
              <div key={area.id} className="bg-gray-800/30 rounded-lg p-3 border border-gray-700/50">
                <div className="flex items-center justify-between mb-2">
                  <div className={`w-3 h-3 rounded-full ${
                    area.color === 'green' ? 'bg-green-500' : 'bg-yellow-500'
                  }`}></div>
                  <span className={`text-sm font-bold ${
                    area.color === 'green' ? 'text-green-400' : 'text-yellow-400'
                  }`}>
                    {area.score}%
                  </span>
                </div>
                <p className="text-white text-sm font-medium">{area.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Services Panel */}
        <div className="cyber-card">
          <h3 className="text-lg font-semibold text-white mb-6">Emergency Services</h3>
          
          {/* Search and Filter */}
          <div className="space-y-4 mb-6">
            <div className="cyber-input-group">
              <Search className="w-5 h-5 text-blue-400" />
              <input
                type="text"
                placeholder="Search services..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="cyber-input"
              />
            </div>
            
            <div className="flex space-x-2">
              <button
                onClick={() => setFilterType('all')}
                className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                  filterType === 'all' 
                    ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' 
                    : 'bg-gray-800/50 text-gray-400 hover:text-white'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilterType('hospital')}
                className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                  filterType === 'hospital' 
                    ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' 
                    : 'bg-gray-800/50 text-gray-400 hover:text-white'
                }`}
              >
                Hospitals
              </button>
              <button
                onClick={() => setFilterType('police')}
                className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                  filterType === 'police' 
                    ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' 
                    : 'bg-gray-800/50 text-gray-400 hover:text-white'
                }`}
              >
                Police
              </button>
            </div>
          </div>

          {/* Services List */}
          <div className="space-y-4">
            {filteredServices.map((service) => (
              <div key={service.id} className="bg-gray-800/30 rounded-lg p-4 border border-gray-700/50">
                <div className="flex items-start space-x-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    service.type === 'hospital' ? 'bg-red-500/20' : 'bg-blue-500/20'
                  }`}>
                    {service.type === 'hospital' ? (
                      <Hospital className="w-5 h-5 text-red-400" />
                    ) : (
                      <Car className="w-5 h-5 text-blue-400" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white font-medium">{service.name}</h4>
                    <p className="text-gray-400 text-sm mt-1">{service.address}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-blue-400 text-sm">{service.distance}</span>
                      <a 
                        href={`tel:${service.phone}`}
                        className="text-green-400 text-sm hover:text-green-300 transition-colors"
                      >
                        {service.phone}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SafetyMap;
import React, { useState } from 'react';
import { MapPin, User, Phone, AlertTriangle, Clock } from 'lucide-react';

const Heatmap: React.FC = () => {
  const [selectedTourist, setSelectedTourist] = useState<any>(null);

  const sosLocations = [
    { id: 1, lat: 40.7829, lng: -73.9654, intensity: 'high', count: 15 },
    { id: 2, lat: 40.7505, lng: -73.9934, intensity: 'medium', count: 8 },
    { id: 3, lat: 40.6892, lng: -74.0445, intensity: 'low', count: 3 },
  ];

  const touristDetails = {
    id: 2547,
    name: 'Sarah Johnson',
    phone: '+1-555-0123',
    email: 'sarah.johnson@email.com',
    sosTime: '14:32 PM',
    location: 'Central Park, NYC',
    emergencyType: 'Medical Emergency',
    status: 'Pending Response',
    coordinates: { lat: 40.7829, lng: -73.9654 }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">SOS Heatmap</h2>
        <p className="text-blue-300">Emergency alert locations and tourist details</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Heatmap */}
        <div className="lg:col-span-2 cyber-card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">SOS Alert Locations</h3>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-sm text-gray-400">High</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span className="text-sm text-gray-400">Medium</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-sm text-gray-400">Low</span>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-800/50 rounded-lg h-96 flex items-center justify-center border border-blue-500/20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
            <div className="text-center relative z-10">
              <MapPin className="w-12 h-12 text-blue-400 mx-auto mb-4" />
              <p className="text-gray-400">Interactive Heatmap</p>
              <p className="text-sm text-blue-300 mt-2">Showing SOS alert density</p>
            </div>
            
            {/* Mock heat points */}
            <div className="absolute top-1/4 left-1/3 w-8 h-8 bg-red-500/40 rounded-full animate-pulse border-2 border-red-500"></div>
            <div className="absolute top-1/2 right-1/3 w-6 h-6 bg-yellow-500/40 rounded-full animate-pulse border-2 border-yellow-500"></div>
            <div className="absolute bottom-1/3 left-1/2 w-4 h-4 bg-blue-500/40 rounded-full animate-pulse border-2 border-blue-500"></div>
          </div>
        </div>

        {/* Tourist Details Panel */}
        <div className="cyber-card">
          <h3 className="text-lg font-semibold text-white mb-6">Tourist Details</h3>
          
          <div className="space-y-6">
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-3">
                <AlertTriangle className="w-5 h-5 text-red-400" />
                <span className="text-red-400 font-medium">Active SOS Alert</span>
              </div>
              <p className="text-white font-semibold">Tourist ID: {touristDetails.id}</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <User className="w-5 h-5 text-blue-400" />
                <div>
                  <p className="text-gray-400 text-sm">Name</p>
                  <p className="text-white font-medium">{touristDetails.name}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-blue-400" />
                <div>
                  <p className="text-gray-400 text-sm">Phone</p>
                  <p className="text-white font-medium">{touristDetails.phone}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-blue-400" />
                <div>
                  <p className="text-gray-400 text-sm">Location</p>
                  <p className="text-white font-medium">{touristDetails.location}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-blue-400" />
                <div>
                  <p className="text-gray-400 text-sm">SOS Time</p>
                  <p className="text-white font-medium">{touristDetails.sosTime}</p>
                </div>
              </div>

              <div className="bg-gray-800/30 rounded-lg p-4">
                <p className="text-gray-400 text-sm mb-1">Emergency Type</p>
                <p className="text-yellow-400 font-medium">{touristDetails.emergencyType}</p>
              </div>

              <div className="bg-gray-800/30 rounded-lg p-4">
                <p className="text-gray-400 text-sm mb-1">Status</p>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                  <p className="text-yellow-400 font-medium">{touristDetails.status}</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-700/50">
              <button className="cyber-button w-full">
                Contact Emergency Services
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Heatmap;
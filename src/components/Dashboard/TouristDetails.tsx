import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar,
  Shield,
  AlertTriangle
} from 'lucide-react';

const TouristDetails: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const tourists = [
    {
      id: 2547,
      name: 'Sarah Johnson',
      email: 'sarah.johnson@email.com',
      phone: '+1-555-0123',
      location: 'Central Park, NYC',
      checkIn: '2024-01-15 09:30 AM',
      status: 'alert',
      emergencyContact: '+1-555-9876',
      hotelName: 'Grand Central Hotel',
      nationality: 'Canadian'
    },
    {
      id: 1832,
      name: 'Michael Chen',
      email: 'michael.chen@email.com',
      phone: '+1-555-0456',
      location: 'Times Square, NYC',
      checkIn: '2024-01-15 11:15 AM',
      status: 'safe',
      emergencyContact: '+1-555-5432',
      hotelName: 'Plaza Hotel',
      nationality: 'Australian'
    },
    {
      id: 3421,
      name: 'Emma Rodriguez',
      email: 'emma.rodriguez@email.com',
      phone: '+1-555-0789',
      location: 'Brooklyn Bridge, NYC',
      checkIn: '2024-01-15 08:45 AM',
      status: 'safe',
      emergencyContact: '+1-555-2109',
      hotelName: '1 Hotels Brooklyn Bridge',
      nationality: 'Spanish'
    },
    {
      id: 4156,
      name: 'James Wilson',
      email: 'james.wilson@email.com',
      phone: '+1-555-0321',
      location: 'Financial District, NYC',
      checkIn: '2024-01-15 10:20 AM',
      status: 'warning',
      emergencyContact: '+1-555-6543',
      hotelName: 'Wall Street Hotel',
      nationality: 'British'
    }
  ];

  const filteredTourists = tourists.filter(tourist => {
    const matchesSearch = tourist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tourist.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tourist.phone.includes(searchTerm);
    const matchesStatus = statusFilter === 'all' || tourist.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'alert':
        return <AlertTriangle className="w-5 h-5 text-red-400" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-400" />;
      default:
        return <Shield className="w-5 h-5 text-green-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'alert':
        return 'text-red-400 bg-red-500/20 border-red-500/30';
      case 'warning':
        return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      default:
        return 'text-green-400 bg-green-500/20 border-green-500/30';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Tourist Details</h2>
          <p className="text-blue-300">Complete registry of all tourists</p>
        </div>
        <div className="text-right">
          <p className="text-white font-semibold">{filteredTourists.length} Tourists</p>
          <p className="text-blue-300 text-sm">Currently registered</p>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="cyber-card">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 cyber-input-group">
            <Search className="w-5 h-5 text-blue-400" />
            <input
              type="text"
              placeholder="Search by name, email, or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="cyber-input"
            />
          </div>
          
          <div className="flex space-x-2">
            {['all', 'safe', 'warning', 'alert'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-lg text-sm capitalize transition-colors ${
                  statusFilter === status 
                    ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' 
                    : 'bg-gray-800/50 text-gray-400 hover:text-white'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tourists Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredTourists.map((tourist) => (
          <div key={tourist.id} className="cyber-card">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">{tourist.name}</h3>
                  <p className="text-gray-400 text-sm">ID: {tourist.id}</p>
                </div>
              </div>
              <div className={`px-3 py-1 rounded-full border text-xs font-medium ${getStatusColor(tourist.status)}`}>
                {tourist.status.toUpperCase()}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm">
                <Mail className="w-4 h-4 text-gray-400" />
                <span className="text-gray-300">{tourist.email}</span>
              </div>
              
              <div className="flex items-center space-x-3 text-sm">
                <Phone className="w-4 h-4 text-gray-400" />
                <span className="text-gray-300">{tourist.phone}</span>
              </div>
              
              <div className="flex items-center space-x-3 text-sm">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span className="text-gray-300">{tourist.location}</span>
              </div>
              
              <div className="flex items-center space-x-3 text-sm">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span className="text-gray-300">{tourist.checkIn}</span>
              </div>

              <div className="pt-3 mt-4 border-t border-gray-700/50">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-400">Hotel</p>
                    <p className="text-white font-medium">{tourist.hotelName}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Nationality</p>
                    <p className="text-white font-medium">{tourist.nationality}</p>
                  </div>
                </div>
                
                <div className="mt-3">
                  <p className="text-gray-400 text-xs">Emergency Contact</p>
                  <p className="text-blue-400 font-medium">{tourist.emergencyContact}</p>
                </div>
              </div>

              <div className="flex space-x-2 pt-3">
                <button className="flex-1 bg-blue-500/20 text-blue-400 px-3 py-2 rounded-lg text-sm font-medium hover:bg-blue-500/30 transition-colors">
                  View Details
                </button>
                <button className="flex-1 bg-gray-800/50 text-gray-300 px-3 py-2 rounded-lg text-sm font-medium hover:bg-gray-700/50 transition-colors">
                  Contact
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredTourists.length === 0 && (
        <div className="cyber-card text-center py-12">
          <User className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-400">No tourists found matching your criteria</p>
        </div>
      )}
    </div>
  );
};

export default TouristDetails;
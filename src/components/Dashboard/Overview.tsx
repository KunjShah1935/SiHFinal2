import React from 'react';
import { 
  AlertTriangle, 
  MapPin, 
  Users, 
  Shield, 
  Clock,
  TrendingUp 
} from 'lucide-react';

const Overview: React.FC = () => {
  const alerts = [
    { id: 1, priority: 'high', message: 'SOS Alert from Tourist ID: 2547', location: 'Central Park, NY', time: '2 min ago' },
    { id: 2, priority: 'medium', message: 'Suspicious activity reported', location: 'Times Square, NY', time: '15 min ago' },
    { id: 3, priority: 'low', message: 'Tourist check-in reminder', location: 'Brooklyn Bridge, NY', time: '1 hour ago' },
  ];

  const stats = [
    { label: 'Active Tourists', value: '1,247', icon: Users, color: 'blue' },
    { label: 'Active Alerts', value: '23', icon: AlertTriangle, color: 'red' },
    { label: 'Safe Zones', value: '89', icon: Shield, color: 'green' },
    { label: 'Emergency Services', value: '156', icon: MapPin, color: 'purple' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">System Overview</h2>
        <p className="text-blue-300">Real-time monitoring dashboard</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="cyber-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">{stat.label}</p>
                <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 bg-${stat.color}-500/20 rounded-lg flex items-center justify-center`}>
                <stat.icon className={`w-6 h-6 text-${stat.color}-400`} />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
              <span className="text-green-400">+12%</span>
              <span className="text-gray-400 ml-1">from last hour</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Real-time Map */}
        <div className="cyber-card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Real-time Tracking</h3>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-green-400 text-sm">Live</span>
            </div>
          </div>
          <div className="bg-gray-800/50 rounded-lg h-64 flex items-center justify-center border border-blue-500/20">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-blue-400 mx-auto mb-4" />
              <p className="text-gray-400">Interactive Map View</p>
              <p className="text-sm text-blue-300 mt-2">Showing 1,247 active tourists</p>
            </div>
          </div>
        </div>

        {/* Active Alerts */}
        <div className="cyber-card">
          <h3 className="text-lg font-semibold text-white mb-6">Active Alerts</h3>
          <div className="space-y-4">
            {alerts.map((alert) => (
              <div key={alert.id} className="bg-gray-800/30 rounded-lg p-4 border-l-4 border-red-500/50">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <AlertTriangle className={`w-4 h-4 ${
                        alert.priority === 'high' ? 'text-red-400' : 
                        alert.priority === 'medium' ? 'text-yellow-400' : 'text-blue-400'
                      }`} />
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        alert.priority === 'high' ? 'bg-red-500/20 text-red-400' :
                        alert.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-blue-500/20 text-blue-400'
                      }`}>
                        {alert.priority.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-white font-medium">{alert.message}</p>
                    <p className="text-gray-400 text-sm mt-1">{alert.location}</p>
                  </div>
                  <div className="flex items-center text-gray-400 text-sm">
                    <Clock className="w-4 h-4 mr-1" />
                    {alert.time}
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

export default Overview;
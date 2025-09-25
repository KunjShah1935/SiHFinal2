import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Menu, Bell, User } from 'lucide-react';

interface HeaderProps {
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const { user } = useAuth();

  return (
    <header className="bg-gray-900/50 backdrop-blur-lg border-b border-blue-500/20 px-4 lg:px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onMenuClick}
            className="text-gray-400 hover:text-white lg:hidden"
          >
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-semibold text-white">Tourist Security Control Center</h1>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative">
            <button className="text-gray-400 hover:text-white">
              <Bell className="w-6 h-6" />
            </button>
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              3
            </span>
          </div>
          
          <div className="flex items-center space-x-3 bg-gray-800/50 rounded-lg px-3 py-2">
            <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-blue-400" />
            </div>
            <span className="text-white text-sm font-medium">{user?.name}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
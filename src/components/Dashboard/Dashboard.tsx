import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import Overview from './Overview';
import Heatmap from './Heatmap';
import SafetyMap from './SafetyMap';
import TouristDetails from './TouristDetails';

const Dashboard: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      
      <div className="flex-1 flex flex-col lg:ml-64">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        
        <main className="flex-1 p-4 lg:p-6">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/overview" element={<Overview />} />
            <Route path="/heatmap" element={<Heatmap />} />
            <Route path="/safety" element={<SafetyMap />} />
            <Route path="/tourists" element={<TouristDetails />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
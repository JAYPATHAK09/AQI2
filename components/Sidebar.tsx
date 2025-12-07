import React, { useState } from 'react';
import { LayoutDashboard, Map, TrendingUp, HeartPulse, Settings, Leaf, LogOut } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'locations', label: 'Locations', icon: Map },
    { id: 'trends', label: 'Trends', icon: TrendingUp },
    { id: 'health', label: 'Advisory', icon: HeartPulse },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="hidden md:flex flex-col w-20 lg:w-64 h-screen bg-brand-card fixed left-0 top-0 border-r border-slate-700/50 z-50">
      <div className="p-6 flex items-center gap-3 justify-center lg:justify-start">
        <div className="bg-brand-green/20 p-2 rounded-xl">
          <Leaf className="w-6 h-6 text-brand-green" />
        </div>
        <span className="text-xl font-bold text-white hidden lg:block">AQI Nav.</span>
      </div>

      <nav className="flex-1 mt-8 px-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-300 group
              ${activeTab === item.id 
                ? 'bg-brand-teal text-white shadow-lg shadow-brand-teal/20' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-brand-green'
              }`}
          >
            <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-brand-green' : ''}`} />
            <span className="font-medium hidden lg:block">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-6">
        <button className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-slate-400 hover:bg-red-500/10 hover:text-red-500 transition-colors">
          <LogOut className="w-5 h-5" />
          <span className="font-medium hidden lg:block">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;

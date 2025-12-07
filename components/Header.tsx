import React from 'react';
import { Search, Bell, Menu, Mic } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Hello, Delhi Resident 👋</h1>
        <p className="text-slate-400 text-sm mt-1">Here's your air quality update for today.</p>
      </div>

      <div className="flex items-center gap-4 w-full md:w-auto">
        <div className="relative flex-1 md:w-96 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-brand-green transition-colors" />
          <input 
            type="text" 
            placeholder="Search any location..." 
            className="w-full bg-brand-card border border-slate-700 text-slate-200 pl-12 pr-12 py-3 rounded-2xl focus:outline-none focus:border-brand-green/50 focus:ring-1 focus:ring-brand-green/50 transition-all placeholder:text-slate-500"
          />
          <Mic className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 cursor-pointer hover:text-brand-green transition-colors" />
        </div>

        <button className="bg-brand-card p-3 rounded-2xl border border-slate-700 text-slate-400 hover:text-white hover:border-brand-green/50 transition-all relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
        </button>
        
        <button className="md:hidden bg-brand-card p-3 rounded-2xl border border-slate-700 text-slate-400">
          <Menu className="w-5 h-5" />
        </button>
        
        <div className="hidden md:block w-11 h-11 rounded-2xl bg-gradient-to-br from-brand-teal to-brand-green p-[2px]">
           <img 
            src="https://picsum.photos/200" 
            alt="Profile" 
            className="w-full h-full rounded-2xl object-cover border-2 border-brand-dark"
           />
        </div>
      </div>
    </header>
  );
};

export default Header;

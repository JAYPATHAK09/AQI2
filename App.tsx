import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import { AQITrendChart } from './components/Charts';
import { KPIGrid, PollutantGrid, HealthAdvisoryPanel, NeighborhoodList, ForecastStrip } from './components/DashboardWidgets';
import { Download, RefreshCw } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-brand-dark font-sans text-slate-200">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="lg:pl-64 min-h-screen transition-all">
        <div className="p-4 md:p-8 max-w-[1600px] mx-auto">
          
          <Header />

          {/* DASHBOARD CONTENT */}
          <div className="space-y-6">
            
            {/* Top Row: Main Status + Actions */}
            <div className="flex flex-col md:flex-row justify-between items-end gap-4">
               <div>
                  <h2 className="text-3xl font-bold text-white mb-2">
                    Delhi, <span className="text-slate-500 text-xl font-normal">India</span>
                  </h2>
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse"></span>
                    Updated: Just now (Jan 20, 2025 4:00 PM)
                  </div>
               </div>
               <div className="flex gap-3">
                 <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-card border border-slate-700 hover:text-white transition-colors text-slate-400">
                    <RefreshCw className="w-4 h-4" />
                    <span className="hidden sm:inline">Refresh</span>
                 </button>
                 <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-green text-brand-dark font-bold hover:bg-brand-green/90 transition-colors shadow-lg shadow-brand-green/20">
                    <Download className="w-4 h-4" />
                    <span>Download Report</span>
                 </button>
               </div>
            </div>

            {/* KPI STRIP */}
            <KPIGrid />

            {/* MAIN GRID */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                
                {/* LEFT COLUMN (2 spans) */}
                <div className="xl:col-span-2 space-y-6">
                    {/* CHART */}
                    <div className="h-[400px]">
                        <AQITrendChart />
                    </div>
                    
                    {/* POLLUTANTS */}
                    <div>
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-white">Pollutant Breakdown</h3>
                            <span className="text-xs text-slate-400 uppercase tracking-wider">Real-time Data</span>
                        </div>
                        <PollutantGrid />
                    </div>

                    {/* FORECAST */}
                    <div>
                        <h3 className="text-lg font-bold text-white mb-4">7 Days Forecast</h3>
                        <ForecastStrip />
                    </div>
                </div>

                {/* RIGHT COLUMN (1 span) */}
                <div className="space-y-6">
                    {/* HEALTH ADVISORY (Sticky visual hierarchy) */}
                    <HealthAdvisoryPanel />

                    {/* NEIGHBORHOODS */}
                    <NeighborhoodList />
                    
                    {/* MAP PLACEHOLDER */}
                    <div className="bg-brand-card rounded-3xl overflow-hidden border border-slate-700/50 h-64 relative group cursor-pointer">
                        <img 
                            src="https://picsum.photos/600/400?grayscale" 
                            alt="Map View" 
                            className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                             <div className="bg-brand-teal/90 backdrop-blur-md px-6 py-3 rounded-full text-white font-bold shadow-xl border border-white/10 group-hover:scale-105 transition-transform">
                                Open Map View
                             </div>
                        </div>
                    </div>
                </div>

            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;

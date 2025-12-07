import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { HOURLY_TREND_DATA, NEIGHBORHOODS } from '../constants';

export const AQITrendChart = () => {
  return (
    <div className="bg-brand-card p-6 rounded-3xl border border-slate-700/50 h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg font-bold text-white">AQI Trend</h3>
          <p className="text-slate-400 text-sm">Last 24 Hours</p>
        </div>
        <div className="flex gap-2">
            <span className="w-3 h-3 rounded-full bg-brand-green"></span>
            <span className="text-xs text-slate-400">Live</span>
        </div>
      </div>
      
      <div className="flex-1 w-full min-h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={HOURLY_TREND_DATA}>
            <defs>
              <linearGradient id="colorAqi" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06D581" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#06D581" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
            <XAxis 
                dataKey="time" 
                stroke="#94a3b8" 
                tick={{fill: '#94a3b8', fontSize: 12}}
                axisLine={false}
                tickLine={false}
            />
            <YAxis 
                stroke="#94a3b8" 
                tick={{fill: '#94a3b8', fontSize: 12}}
                axisLine={false}
                tickLine={false}
            />
            <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
                itemStyle={{ color: '#06D581' }}
            />
            <Area 
                type="monotone" 
                dataKey="aqi" 
                stroke="#06D581" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorAqi)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const MiniTrendSparkline = ({ data, color = '#06D581' }: { data: number[], color?: string }) => {
    // Transform simple array to object array for recharts
    const chartData = data.map((val, i) => ({ i, val }));
    
    return (
        <div className="h-10 w-24">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                    <Area type="monotone" dataKey="val" stroke={color} fill="none" strokeWidth={2} />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    )
}

import React from 'react';
import { Wind, Droplets, Thermometer, CloudRain, AlertTriangle, Download, ArrowUpRight, ArrowDownRight, MoveRight, MapPin } from 'lucide-react';
import { KPI_DATA, POLLUTANTS, HEALTH_ADVISORY, NEIGHBORHOODS, FORECAST } from '../constants';
import { MiniTrendSparkline } from './Charts';

// --- KPI Card ---
interface KPICardProps {
    label: string;
    value: string | number;
    unit: string;
    status?: string;
    icon: React.ElementType;
    trend?: 'up' | 'down' | 'stable';
}

const KPICard: React.FC<KPICardProps> = ({ label, value, unit, status, icon: Icon, trend }) => {
    return (
        <div className="bg-brand-card p-5 rounded-3xl border border-slate-700/50 hover:border-brand-green/30 transition-all group">
            <div className="flex justify-between items-start mb-4">
                <div className="bg-slate-800 p-2.5 rounded-2xl group-hover:bg-brand-teal transition-colors">
                    <Icon className="w-6 h-6 text-brand-green group-hover:text-white" />
                </div>
                {trend && (
                    <div className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full ${trend === 'up' ? 'bg-red-500/10 text-red-500' : 'bg-brand-green/10 text-brand-green'}`}>
                        {trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                        <span>{trend === 'up' ? '+2.4%' : '-1.1%'}</span>
                    </div>
                )}
            </div>
            <div>
                <h4 className="text-slate-400 text-sm font-medium">{label}</h4>
                <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-2xl font-bold text-white">{value}</span>
                    <span className="text-xs text-slate-500">{unit}</span>
                </div>
                {status && (
                    <p className={`text-xs mt-2 font-medium ${
                        status === 'Severe' || status === 'Very Poor' ? 'text-red-400' : 
                        status === 'Poor' ? 'text-orange-400' : 
                        status === 'Moderate' ? 'text-yellow-400' : 'text-brand-green'
                    }`}>
                        {status}
                    </p>
                )}
            </div>
        </div>
    );
};

// --- Pollutant Grid ---
export const PollutantGrid = () => {
    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {POLLUTANTS.map((pol) => (
                <div key={pol.name} className="bg-brand-card p-4 rounded-2xl border border-slate-700/50 flex flex-col justify-between">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-slate-400 font-medium text-sm">{pol.name}</span>
                        <div className={`w-2 h-2 rounded-full ${
                             pol.status === 'Severe' ? 'bg-red-500' : 
                             pol.status === 'Poor' ? 'bg-orange-500' : 
                             pol.status === 'Moderate' ? 'bg-yellow-500' : 'bg-brand-green'
                        }`} />
                    </div>
                    <div>
                        <span className="text-xl font-bold text-white">{pol.value}</span>
                        <span className="text-xs text-slate-500 ml-1">{pol.unit}</span>
                    </div>
                </div>
            ))}
        </div>
    );
};

// --- Health Advisory ---
export const HealthAdvisoryPanel = () => {
    return (
        <div className="bg-gradient-to-br from-brand-teal to-[#054a55] p-6 rounded-3xl text-white relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-brand-green/20 rounded-full -ml-12 -mb-12 blur-xl"></div>
            
            <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-white/10 rounded-xl backdrop-blur-sm">
                        <AlertTriangle className="w-6 h-6 text-yellow-300" />
                    </div>
                    <span className="font-semibold text-lg">Health Advisory</span>
                </div>
                
                <h3 className="text-2xl font-bold mb-2">{HEALTH_ADVISORY.riskLevel} Risk!</h3>
                <p className="text-slate-200 text-sm mb-6 leading-relaxed opacity-90">
                    {HEALTH_ADVISORY.message}
                </p>

                <div className="space-y-3">
                    {HEALTH_ADVISORY.precautions.map((tip, idx) => (
                        <div key={idx} className="flex items-center gap-3 bg-black/20 p-3 rounded-xl border border-white/5">
                            <div className="w-1.5 h-1.5 rounded-full bg-brand-green"></div>
                            <span className="text-sm font-medium">{tip}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// --- Neighborhood Table ---
export const NeighborhoodList = () => {
    return (
        <div className="bg-brand-card p-6 rounded-3xl border border-slate-700/50">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-white">Nearby Stations</h3>
                <button className="text-xs text-brand-green flex items-center gap-1 hover:underline">
                    View All <MoveRight className="w-3 h-3" />
                </button>
            </div>
            
            <div className="space-y-4">
                {NEIGHBORHOODS.map((hood) => (
                    <div key={hood.id} className="flex items-center justify-between p-3 hover:bg-slate-800 rounded-xl transition-colors cursor-pointer group">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-slate-800 rounded-lg group-hover:bg-brand-teal/20 transition-colors">
                                <MapPin className="w-4 h-4 text-slate-400 group-hover:text-brand-green" />
                            </div>
                            <div>
                                <h5 className="text-sm font-semibold text-white">{hood.name}</h5>
                                <span className="text-xs text-slate-500">Delhi NCR</span>
                            </div>
                        </div>
                        
                        <div className="flex items-center gap-6">
                            <MiniTrendSparkline data={hood.trend} color={hood.aqi > 300 ? '#ef4444' : '#06D581'} />
                            <div className="text-right w-16">
                                <span className={`block font-bold ${hood.aqi > 300 ? 'text-red-400' : 'text-brand-green'}`}>
                                    {hood.aqi}
                                </span>
                                <span className="text-[10px] text-slate-500">AQI</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

// --- 7 Day Forecast ---
export const ForecastStrip = () => {
    const getIcon = (condition: string) => {
        switch(condition) {
            case 'Sunny': return <Wind className="w-5 h-5 text-yellow-400" />;
            case 'Rainy': return <CloudRain className="w-5 h-5 text-blue-400" />;
            case 'Storm': return <AlertTriangle className="w-5 h-5 text-purple-400" />;
            default: return <Droplets className="w-5 h-5 text-slate-400" />;
        }
    };

    return (
        <div className="w-full overflow-x-auto pb-2 custom-scrollbar">
            <div className="flex gap-4 min-w-max">
                {FORECAST.map((day, idx) => (
                    <div key={idx} className={`flex flex-col items-center p-4 rounded-3xl min-w-[100px] border transition-all cursor-pointer
                        ${idx === 0 
                            ? 'bg-brand-green text-brand-dark border-brand-green shadow-lg shadow-brand-green/20' 
                            : 'bg-brand-card text-slate-300 border-slate-700/50 hover:border-slate-500'
                        }`}
                    >
                        <span className="text-xs font-medium opacity-80">{day.day}</span>
                        <span className="text-sm font-bold mt-1">{day.date}</span>
                        
                        <div className="my-4 p-2 bg-black/10 rounded-full">
                            {getIcon(day.condition)}
                        </div>
                        
                        <span className="text-lg font-bold">{day.temp}°</span>
                        <div className={`text-xs mt-1 font-bold px-2 py-0.5 rounded-full ${
                             idx === 0 ? 'bg-black/20' : 'bg-slate-800'
                        }`}>
                            {day.aqi} AQI
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export const KPIGrid = () => {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
             {KPI_DATA.map((metric) => {
                 let Icon = Wind;
                 if (metric.id === 'temp') Icon = Thermometer;
                 if (metric.id === 'humidity') Icon = Droplets;
                 if (metric.id === 'pm25') Icon = CloudRain;
                 
                 return (
                     <KPICard 
                        key={metric.id}
                        label={metric.label}
                        value={metric.value}
                        unit={metric.unit}
                        status={metric.status}
                        trend={metric.trend}
                        icon={Icon}
                     />
                 )
             })}
        </div>
    )
}

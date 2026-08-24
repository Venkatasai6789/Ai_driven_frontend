import React, { useState } from 'react';
import { ChevronDown, ArrowDownRight, ArrowUpRight } from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';

const mockTelemetryHistory = [
  { time: '10:30', mttr: 1.8, accuracy: 96.2, volume: 8 },
  { time: '10:40', mttr: 1.6, accuracy: 96.5, volume: 12 },
  { time: '10:50', mttr: 2.1, accuracy: 95.8, volume: 18 },
  { time: '11:00', mttr: 1.4, accuracy: 97.1, volume: 24 },
  { time: '11:10', mttr: 1.3, accuracy: 97.4, volume: 15 },
  { time: '11:20', mttr: 1.5, accuracy: 96.9, volume: 22 },
  { time: '11:30', mttr: 1.4, accuracy: 98.4, volume: 24 },
];

export const SystemMetrics: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'Last 1 Hour' | 'Last 24 Hours' | 'Last 7 Days'>('Last 1 Hour');

  return (
    <div
      id="system-metrics-card"
      className="bg-white border border-[#E5E8E5] rounded-2xl p-4 shadow-[0_1px_2px_rgba(15,23,42,0.02)] flex flex-col justify-between flex-1 min-h-[220px]"
    >
      {/* Card Header */}
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2">
          <span className="w-5 h-5 rounded-md bg-[#F0F2F0] text-[#111312] text-[10px] font-bold flex items-center justify-center">
            6
          </span>
          <h2 className="text-[12px] font-bold text-[#111312] tracking-wider uppercase">
            SLO & PLATFORM MTTR METRICS
          </h2>
        </div>

        {/* Time Range Selector */}
        <div className="relative">
          <button
            id="time-range-selector-btn"
            className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium text-[#111312] bg-white border border-[#E5E8E5] rounded-lg hover:bg-[#F7F8F7] transition-colors cursor-pointer shadow-2xs"
          >
            <span>{timeRange}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#606763]" />
          </button>
        </div>
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-2">
        {/* Metric 1: MTTR */}
        <div className="bg-[#FAFAFA] border border-[#F0F2F0] rounded-xl p-2.5 flex flex-col">
          <span className="text-[9.5px] text-[#606763] font-medium uppercase tracking-wider">
            MTTR Target
          </span>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-[17px] font-bold text-[#111312]">1.4s</span>
          </div>
          <div className="flex items-center gap-1 text-[9.5px] text-[#15803D] font-medium mt-0.5">
            <ArrowDownRight className="w-3 h-3 text-[#15803D]" />
            <span>-32% vs 24h</span>
          </div>
        </div>

        {/* Metric 2: Success Rate */}
        <div className="bg-[#FAFAFA] border border-[#F0F2F0] rounded-xl p-2.5 flex flex-col">
          <span className="text-[9.5px] text-[#606763] font-medium uppercase tracking-wider">
            Auto-Resolve
          </span>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-[17px] font-bold text-[#111312]">98.4%</span>
          </div>
          <div className="flex items-center gap-1 text-[9.5px] text-[#15803D] font-medium mt-0.5">
            <ArrowUpRight className="w-3 h-3 text-[#15803D]" />
            <span>+4.2% vs 24h</span>
          </div>
        </div>

        {/* Metric 3: Incidents Resolved */}
        <div className="bg-[#FAFAFA] border border-[#F0F2F0] rounded-xl p-2.5 flex flex-col">
          <span className="text-[9.5px] text-[#606763] font-medium uppercase tracking-wider">
            Incidents
          </span>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-[17px] font-bold text-[#111312]">24</span>
          </div>
          <div className="flex items-center gap-1 text-[9.5px] text-[#15803D] font-medium mt-0.5">
            <ArrowUpRight className="w-3 h-3 text-[#15803D]" />
            <span>+14 vs 24h</span>
          </div>
        </div>

        {/* Metric 4: Triage Accuracy */}
        <div className="bg-[#FAFAFA] border border-[#F0F2F0] rounded-xl p-2.5 flex flex-col">
          <span className="text-[9.5px] text-[#606763] font-medium uppercase tracking-wider">
            Triage Precision
          </span>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-[17px] font-bold text-[#111312]">96.7%</span>
          </div>
          <div className="flex items-center gap-1 text-[9.5px] text-[#15803D] font-medium mt-0.5">
            <ArrowUpRight className="w-3 h-3 text-[#15803D]" />
            <span>+3.1% vs 24h</span>
          </div>
        </div>
      </div>

      {/* Real-time MTTR Resolution Velocity Sparkline */}
      <div className="h-[95px] w-full bg-[#FAFAFA] rounded-xl border border-[#F0F2F0] p-1.5 flex flex-col justify-between">
        <div className="flex items-center justify-between px-1 text-[9.5px] text-[#606763]">
          <span className="font-semibold text-[#111312]">MTTR Resolution Curve (Seconds)</span>
          <span className="text-[#15803D] font-bold">● p99 1.42s Nominal</span>
        </div>

        <div className="h-[70px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={mockTelemetryHistory}
              margin={{ top: 2, right: 4, left: -28, bottom: 0 }}
            >
              <defs>
                <linearGradient id="mttrGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22C55E" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#22C55E" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="time"
                stroke="#929894"
                fontSize={9}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#929894"
                fontSize={9}
                tickLine={false}
                axisLine={false}
                domain={[0, 3]}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-[#111312] text-white px-2 py-1 rounded text-[10px] font-mono shadow-md">
                        <span>{payload[0].payload.time}: </span>
                        <strong className="text-[#4ADE80]">{payload[0].value}s MTTR</strong>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Area
                type="monotone"
                dataKey="mttr"
                stroke="#22C55E"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#mttrGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

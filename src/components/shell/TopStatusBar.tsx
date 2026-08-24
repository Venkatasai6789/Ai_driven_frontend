import React from 'react';
import { AlertTriangle, Sparkles, ShieldCheck, Activity } from 'lucide-react';

interface TopStatusBarProps {
  searchQuery?: string;
  onSearchChange?: (val: string) => void;
}

export const TopStatusBar: React.FC<TopStatusBarProps> = () => {
  return (
    <header
      id="top-executive-bar"
      className="w-full flex-shrink-0 flex items-center gap-2.5 px-4 pt-3 pb-1 select-none"
    >
      {/* 1. Platform Brand & Architecture Identifier */}
      <div
        id="aurora-brand"
        className="flex items-center gap-3 bg-white border border-[#E5E8E5] rounded-2xl px-4 py-2.5 h-[62px] min-w-[250px] shadow-[0_1px_2px_rgba(15,23,42,0.02)]"
      >
        {/* Geometric Mark */}
        <div className="w-8 h-8 rounded-xl bg-[#F0FDF4] border border-[#DCFCE7] flex items-center justify-center flex-shrink-0">
          <div className="grid grid-cols-2 gap-0.5">
            <div className="w-2 h-2 rounded-[2px] bg-[#16A34A]" />
            <div className="w-2 h-2 rounded-[2px] bg-[#22C55E]" />
            <div className="w-2 h-2 rounded-[2px] bg-[#4ADE80]" />
            <div className="w-2 h-2 rounded-[2px] bg-[#15803D]" />
          </div>
        </div>

        <div className="flex flex-col">
          <span className="text-[13px] font-bold text-[#111312] tracking-wider uppercase leading-tight">
            AURORA SRE
          </span>
          <span className="text-[10px] text-[#606763] leading-tight mt-0.5 font-medium">
            Autonomous Incident Engine
          </span>
        </div>
      </div>

      {/* 2. Metric: Cluster Health */}
      <div
        id="metric-system-health"
        className="flex-1 bg-white border border-[#E5E8E5] rounded-2xl px-3.5 py-2 h-[62px] flex flex-col justify-center shadow-[0_1px_2px_rgba(15,23,42,0.02)]"
      >
        <span className="text-[10px] text-[#606763] font-medium leading-none">
          Cluster Health
        </span>
        <div className="flex items-center gap-1.5 mt-1">
          <span className="w-2 h-2 rounded-full bg-[#22C55E] inline-block" />
          <span className="text-[12.5px] font-bold text-[#15803D] tracking-tight">
            OPERATIONAL
          </span>
        </div>
        <span className="text-[9.5px] text-[#929894] leading-none mt-0.5">
          Envoy Mesh · 99.99% SLO
        </span>
      </div>

      {/* 3. Metric: Active Incidents */}
      <div
        id="metric-active-incidents"
        className="flex-1 bg-white border border-[#E5E8E5] rounded-2xl px-3.5 py-2 h-[62px] flex flex-col justify-center shadow-[0_1px_2px_rgba(15,23,42,0.02)]"
      >
        <span className="text-[10px] text-[#606763] font-medium leading-none">
          Active Incidents
        </span>
        <div className="flex items-center gap-1.5 mt-1">
          <AlertTriangle className="w-3.5 h-3.5 text-[#EF4444] fill-[#EF4444]" />
          <span className="text-[13px] font-bold text-[#111312] tracking-tight">
            01 CRITICAL
          </span>
        </div>
        <span className="text-[9.5px] text-[#929894] leading-none mt-0.5">
          2 Degraded · Auto-triaging
        </span>
      </div>

      {/* 4. Metric: Inference Engine Runtime */}
      <div
        id="metric-ai-engine"
        className="flex-1 bg-white border border-[#E5E8E5] rounded-2xl px-3.5 py-2 h-[62px] flex flex-col justify-center shadow-[0_1px_2px_rgba(15,23,42,0.02)]"
      >
        <span className="text-[10px] text-[#606763] font-medium leading-none">
          Inference Engine
        </span>
        <div className="flex items-center gap-1.5 mt-1">
          <Sparkles className="w-3.5 h-3.5 text-[#6366F1] fill-[#6366F1]" />
          <span className="text-[12.5px] font-bold text-[#6366F1] tracking-tight">
            ACTIVE (p99 38ms)
          </span>
        </div>
        <span className="text-[9.5px] text-[#929894] leading-none mt-0.5">
          Gemini SRE Reasoning Model
        </span>
      </div>

      {/* 5. Metric: Semantic Vector Runbook Index */}
      <div
        id="metric-vector-match"
        className="flex-1 bg-white border border-[#E5E8E5] rounded-2xl px-3.5 py-2 h-[62px] flex flex-col justify-center shadow-[0_1px_2px_rgba(15,23,42,0.02)]"
      >
        <span className="text-[10px] text-[#606763] font-medium leading-none">
          Semantic Runbook Index
        </span>
        <div className="flex items-center gap-1.5 mt-1">
          <ShieldCheck className="w-3.5 h-3.5 text-[#2563EB] fill-[#2563EB]" />
          <span className="text-[12.5px] font-bold text-[#111312] tracking-tight">
            98.4% Match
          </span>
        </div>
        <span className="text-[9.5px] text-[#929894] leading-none mt-0.5">
          pgvector HNSW Vector Index
        </span>
      </div>
    </header>
  );
};

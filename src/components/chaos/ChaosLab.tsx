import React from 'react';
import { Bug, Database, HardDrive, ShieldAlert, Search } from 'lucide-react';
import { ChaosExperiment } from '../../types';
import { chaosExperiments } from '../../data/mockIncidents';
import { motion } from 'motion/react';

interface ChaosLabProps {
  currentExperimentId: string;
  onTriggerExperiment: (exp: ChaosExperiment) => void;
}

export const ChaosLab: React.FC<ChaosLabProps> = ({
  currentExperimentId,
  onTriggerExperiment,
}) => {
  return (
    <div
      id="chaos-lab-card"
      className="bg-white border border-[#E5E8E5] rounded-2xl p-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.02)] flex flex-col justify-between"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-0.5">
        <div className="flex items-center gap-2">
          <span className="w-5 h-5 rounded-md bg-[#F0F2F0] text-[#111312] text-[10px] font-bold flex items-center justify-center">
            2
          </span>
          <h2 className="text-[12px] font-bold text-[#111312] tracking-wider uppercase">
            FAULT INJECTION SUITE — Disaster Recovery Simulation
          </h2>
        </div>

        <span className="text-[10px] text-[#606763] font-medium hidden sm:inline">
          5 Failure Scenarios
        </span>
      </div>

      <p className="text-[10.5px] text-[#606763] mb-2">
        Inject simulated cluster failures to validate automated runbook resolution & guardrail policies
      </p>

      {/* 5 Chaos Action Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-2">
        {chaosExperiments.map((exp) => {
          const isActive = exp.id === currentExperimentId;

          let icon = <Bug className="w-3.5 h-3.5 text-[#EF4444]" />;
          let iconBg = 'bg-[#FEE2E2]';
          if (exp.type === 'db') {
            icon = <Database className="w-3.5 h-3.5 text-[#F97316]" />;
            iconBg = 'bg-[#FFEDD5]';
          } else if (exp.type === 'disk') {
            icon = <HardDrive className="w-3.5 h-3.5 text-[#D97706]" />;
            iconBg = 'bg-[#FEF3C7]';
          } else if (exp.type === 'security') {
            icon = <ShieldAlert className="w-3.5 h-3.5 text-[#9333EA]" />;
            iconBg = 'bg-[#F3E8FF]';
          } else if (exp.type === 'rag') {
            icon = <Search className="w-3.5 h-3.5 text-[#0284C7]" />;
            iconBg = 'bg-[#E0F2FE]';
          }

          return (
            <motion.button
              key={exp.id}
              id={`trigger-${exp.id}`}
              onClick={() => onTriggerExperiment(exp)}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className={`flex items-center gap-2 px-2.5 py-1.5 rounded-xl border text-left transition-all cursor-pointer min-w-0 ${
                isActive
                  ? 'border-[#22C55E] ring-2 ring-[#DCFCE7] bg-[#F0FDF4] shadow-xs'
                  : 'border-[#E5E8E5] bg-white hover:border-[#CBD5E1] hover:bg-[#FAFAFA] shadow-xs'
              }`}
            >
              <div
                className={`w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 ${iconBg}`}
              >
                {icon}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[10.5px] font-bold text-[#111312] leading-tight truncate">
                  {exp.title}
                </span>
                <span className="text-[9px] text-[#929894] font-medium leading-none mt-0.5 truncate">
                  {exp.sop}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

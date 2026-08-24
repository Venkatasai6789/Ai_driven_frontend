import React from 'react';
import { AlertTriangle, Clock, ArrowUpRight } from 'lucide-react';
import { ActiveIncidentState } from '../../types';

interface ActiveIncidentCardProps {
  activeIncident: ActiveIncidentState;
  onInvestigate: () => void;
}

export const ActiveIncidentCard: React.FC<ActiveIncidentCardProps> = ({
  activeIncident,
  onInvestigate,
}) => {
  return (
    <div
      id="active-incident-spotlight-card"
      className="bg-white border border-[#E5E8E5] rounded-2xl p-4 shadow-[0_1px_2px_rgba(15,23,42,0.02)] flex flex-col justify-between"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2">
          <span className="w-5 h-5 rounded-md bg-[#F0F2F0] text-[#111312] text-[10px] font-bold flex items-center justify-center">
            4
          </span>
          <h2 className="text-[12px] font-bold text-[#111312] tracking-wider uppercase">
            ACTIVE INCIDENT MONITOR
          </h2>
        </div>

        <button
          id="view-incident-details-link"
          onClick={onInvestigate}
          className="text-[11px] font-semibold text-[#15803D] hover:underline cursor-pointer"
        >
          View Post-Mortem
        </button>
      </div>

      {/* Incident Box Container */}
      <div className="border border-[#FDA4AF] bg-[#FFF5F5] rounded-xl p-3 flex flex-col gap-2">
        {/* Top Row: Severity Badge + ID + Time */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FFE4E6] text-[#E11D48] text-[10px] font-bold">
              <AlertTriangle className="w-3 h-3 fill-[#E11D48] text-[#FFE4E6]" />
              {activeIncident.severity}
            </span>
            <span className="text-[11px] font-mono font-bold text-[#111312]">
              {activeIncident.incidentId}
            </span>
          </div>

          <div className="flex items-center gap-1 text-[10px] text-[#606763] font-medium">
            <Clock className="w-3 h-3 text-[#606763]" />
            <span>{activeIncident.timeAgo}</span>
          </div>
        </div>

        {/* Title and Description */}
        <div>
          <h3 className="text-[13px] font-bold text-[#111312] leading-snug">
            {activeIncident.title}
          </h3>
          <p className="text-[11px] text-[#475569] mt-0.5 leading-normal">
            {activeIncident.description}
          </p>
        </div>

        {/* 4 Metric Blocks */}
        <div className="grid grid-cols-4 gap-2 pt-0.5">
          {/* Block 1 */}
          <div className="bg-white border border-[#E5E8E5] rounded-lg p-1.5 flex flex-col">
            <span className="text-[9px] text-[#929894] font-medium leading-none mb-1">
              Confidence
            </span>
            <span className="text-[12.5px] font-bold text-[#15803D] leading-tight">
              {activeIncident.confidence}%
            </span>
          </div>

          {/* Block 2 */}
          <div className="bg-white border border-[#E5E8E5] rounded-lg p-1.5 flex flex-col">
            <span className="text-[9px] text-[#929894] font-medium leading-none mb-1">
              Runbook
            </span>
            <span className="text-[10.5px] font-bold text-[#111312] leading-tight truncate">
              {activeIncident.sopMatched}
            </span>
          </div>

          {/* Block 3 */}
          <div className="bg-white border border-[#E5E8E5] rounded-lg p-1.5 flex flex-col">
            <span className="text-[9px] text-[#929894] font-medium leading-none mb-1">
              MTTR
            </span>
            <span className="text-[11.5px] font-bold text-[#111312] leading-tight">
              {activeIncident.duration}
            </span>
          </div>

          {/* Block 4 */}
          <div className="bg-white border border-[#E5E8E5] rounded-lg p-1.5 flex flex-col">
            <span className="text-[9px] text-[#929894] font-medium leading-none mb-1">
              Blast Radius
            </span>
            <span className="text-[10.5px] font-bold text-[#111312] leading-tight truncate">
              {activeIncident.blastRadius}
            </span>
          </div>
        </div>

        {/* CTA Button */}
        <button
          id="investigate-incident-btn"
          onClick={onInvestigate}
          className="w-full py-1.5 bg-white hover:bg-[#FAFAFA] border border-[#E5E8E5] text-[#111312] text-[11px] font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
        >
          <span>Open Post-Mortem Dossier</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#111312]" />
        </button>
      </div>
    </div>
  );
};

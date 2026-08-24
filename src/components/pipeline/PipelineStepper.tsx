import React, { useState } from 'react';
import { Check, ShieldCheck, Copy, CheckCheck } from 'lucide-react';
import { ActiveIncidentState } from '../../types';
import { motion, AnimatePresence } from 'motion/react';

interface PipelineStepperProps {
  activeIncident: ActiveIncidentState;
}

export const PipelineStepper: React.FC<PipelineStepperProps> = ({ activeIncident }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyCommand = () => {
    navigator.clipboard?.writeText(activeIncident.proposedCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Compact, professional stage labels that never collide
  const stepShortLabels = ['Ingest', 'Vector', 'Triage', 'Guardrail', 'Execute', 'Verify'];

  return (
    <div
      id="pipeline-stepper-card"
      className="bg-white border border-[#E5E8E5] rounded-2xl p-4 shadow-[0_1px_2px_rgba(15,23,42,0.02)] flex flex-col justify-between"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2">
          <span className="w-5 h-5 rounded-md bg-[#F0F2F0] text-[#111312] text-[10px] font-bold flex items-center justify-center">
            5
          </span>
          <h2 className="text-[12px] font-bold text-[#111312] tracking-wider uppercase">
            AUTONOMOUS REMEDIATION PIPELINE
          </h2>
          <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#ECFDF3] border border-[#DCFCE7] text-[10px] font-semibold text-[#15803D]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
            Live Guardrail
          </span>
        </div>
      </div>

      {/* Stepper Pipeline Bar */}
      <div className="w-full px-1 py-1.5">
        <div className="flex items-center justify-between relative">
          {/* Horizontal Connecting Line Behind Steps */}
          <div className="absolute top-3 left-4 right-4 h-[2px] bg-[#E5E8E5] -z-0">
            <motion.div
              className="h-full bg-[#22C55E]"
              initial={false}
              animate={{
                width: `${(activeIncident.currentStepIndex / (activeIncident.steps.length - 1)) * 100}%`,
              }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
            />
          </div>

          {/* Steps */}
          {activeIncident.steps.map((step, idx) => {
            const isCompleted = step.status === 'completed';
            const isActive = step.status === 'active';

            return (
              <div
                key={step.id}
                className="flex flex-col items-center relative z-1 flex-1 min-w-0"
              >
                {/* Step Circle */}
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-all ${
                    isCompleted
                      ? 'bg-[#22C55E] text-white shadow-xs'
                      : isActive
                      ? 'bg-white border-2 border-[#22C55E] text-[#15803D] ring-3 ring-[#DCFCE7] shadow-xs'
                      : 'bg-[#F0F2F0] text-[#929894] border border-[#E5E8E5]'
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-3 h-3 stroke-[2.5]" />
                  ) : (
                    <span>{step.id}</span>
                  )}
                </div>

                {/* Step Label */}
                <span
                  className={`text-[9.5px] font-semibold mt-1.5 leading-tight text-center truncate w-full ${
                    isCompleted || isActive ? 'text-[#111312]' : 'text-[#929894]'
                  }`}
                >
                  {stepShortLabels[idx] || step.label}
                </span>

                {/* Step Time */}
                <span
                  className={`text-[8.5px] leading-tight font-mono mt-0.5 truncate w-full text-center ${
                    isActive
                      ? 'text-[#15803D] font-bold'
                      : isCompleted
                      ? 'text-[#606763]'
                      : 'text-[#929894]'
                  }`}
                >
                  {step.time || step.sublabel}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Current Step Inspector Box */}
      <div className="mt-1 bg-[#FAFAFA] rounded-xl border border-[#F0F2F0] p-2.5 flex flex-col gap-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIncident.incidentId + '-' + activeIncident.currentStepName}
            initial={{ opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -3 }}
            transition={{ duration: 0.15 }}
            className="flex flex-col gap-2 flex-1 justify-between"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[9px] text-[#606763] font-medium tracking-wide block leading-none mb-1 uppercase">
                  Current Execution Phase
                </span>
                <h4 className="text-[11.5px] font-bold text-[#111312] leading-tight">
                  {activeIncident.currentStepName}
                </h4>
                <p className="text-[10px] text-[#606763] mt-0.5 leading-normal">
                  {activeIncident.currentStepDescription}
                </p>
              </div>

              <div className="flex flex-col items-end flex-shrink-0 ml-2">
                <span className="text-[9px] text-[#929894] font-medium leading-none mb-1">
                  Risk Tier
                </span>
                <div className="flex items-center gap-1 px-1.5 py-0.5 bg-[#DCFCE7] text-[#15803D] text-[9.5px] font-bold rounded">
                  <ShieldCheck className="w-3 h-3" />
                  <span>{activeIncident.riskLevel}</span>
                </div>
              </div>
            </div>

            {/* Proposed Command Row */}
            <div>
              <span className="text-[9px] text-[#606763] font-medium block leading-none mb-1">
                Deterministic CLI Command
              </span>
              <div className="flex items-center justify-between gap-2 bg-white border border-[#E5E8E5] rounded-lg px-2.5 py-1.5 shadow-2xs">
                <code className="text-[10px] font-mono text-[#111312] font-semibold truncate flex-1">
                  {activeIncident.proposedCommand}
                </code>

                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <button
                    onClick={handleCopyCommand}
                    title="Copy command"
                    className="p-1 text-[#606763] hover:text-[#111312] hover:bg-[#F0F2F0] rounded transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <CheckCheck className="w-3.5 h-3.5 text-[#22C55E]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>

                  <div className="flex items-center pl-1.5 border-l border-[#E5E8E5]">
                    <span className="px-1.5 py-0.5 text-[9px] font-bold bg-[#DCFCE7] text-[#15803D] rounded">
                      {activeIncident.category}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Next Step Row */}
            <div className="flex items-center justify-between text-[9.5px] pt-1 border-t border-[#F0F2F0]">
              <span className="text-[#606763]">
                Next Phase: <strong className="text-[#111312] font-semibold">{activeIncident.nextStepLabel}</strong>
              </span>
              <span className="text-[#15803D] font-semibold">
                {activeIncident.nextStepStatus}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import {
  X,
  Sparkles,
  Copy,
  CheckCheck,
  ShieldCheck,
  Terminal,
  Clock,
  FileText,
  ListOrdered,
} from 'lucide-react';
import { ActiveIncidentState } from '../../types';
import { motion, AnimatePresence } from 'motion/react';

interface PostMortemDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeIncident: ActiveIncidentState;
}

export const PostMortemDrawer: React.FC<PostMortemDrawerProps> = ({
  isOpen,
  onClose,
  activeIncident,
}) => {
  const [activeTab, setActiveTab] = useState<'Summary' | 'Timeline' | 'Remediation' | 'Actions'>('Summary');
  const [copied, setCopied] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyMarkdown = () => {
    const markdownContent = `# Incident Post-Mortem Report: ${activeIncident.title}
Incident ID: ${activeIncident.incidentId} | Severity: ${activeIncident.severity}
Triaged & Remediated by Aurora Autonomous SRE Engine

## 1. Executive Summary
${activeIncident.postMortem.executiveSummary}

## 2. Impact Analysis
- Target Service: ${activeIncident.postMortem.impact.service}
- Severity Tier: ${activeIncident.postMortem.impact.severity}
- Time to Remediate (MTTR): ${activeIncident.postMortem.impact.duration}
- Affected Clients: ${activeIncident.postMortem.impact.usersAffected}
- Availability Impact: ${activeIncident.postMortem.impact.availabilityImpact}

## 3. Root Cause Analysis
${activeIncident.postMortem.rootCauseAnalysis}

## 4. Chronological Incident Timeline
| Time (UTC) | Event Description | Source |
|---|---|---|
${activeIncident.timeline.map((t) => `| ${t.time} | ${t.event} | ${t.source} |`).join('\n')}

## 5. Executed Remediation Command
\`\`\`bash
${activeIncident.terminalOutput}
\`\`\`

## 6. Preventative & Guardrail Measures
${activeIncident.postMortem.preventativeMeasures.map((m) => `- ${m}`).join('\n')}

## 7. Action Items
${activeIncident.postMortem.actionItems.map((a) => `- ${a}`).join('\n')}
`;

    navigator.clipboard?.writeText(markdownContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(activeIncident.terminalOutput);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop overlay */}
          <motion.div
            id="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 backdrop-blur-[1.5px] z-40"
          />

          {/* Slide-over Drawer Panel */}
          <motion.aside
            id="post-mortem-drawer"
            role="dialog"
            aria-label="Incident Post-Mortem Dossier"
            aria-modal="true"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="fixed inset-y-0 right-0 w-[520px] max-w-[95vw] h-full bg-[#F7F8F7] border-l border-[#E5E8E5] flex flex-col justify-between shadow-2xl z-50 overflow-hidden select-text"
          >
            {/* Drawer Header */}
            <div className="p-4 border-b border-[#E5E8E5] bg-white flex-shrink-0">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-md bg-[#F0F2F0] text-[#111312] text-[10px] font-bold flex items-center justify-center">
                    PM
                  </span>
                  <h2 className="text-[12px] font-bold text-[#111312] tracking-wider uppercase">
                    INCIDENT POST-MORTEM DOSSIER
                  </h2>
                </div>
                <button
                  id="close-drawer-btn"
                  onClick={onClose}
                  aria-label="Close dossier"
                  className="p-1.5 text-[#606763] hover:text-[#111312] hover:bg-[#F0F2F0] rounded-lg transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Metadata Badge Row */}
              <div className="flex items-center justify-between mt-1 mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 text-[10px] font-mono font-bold rounded-md bg-[#F0F2F0] text-[#111312]">
                    {activeIncident.incidentId}
                  </span>
                  <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-[#FFE4E6] text-[#E11D48]">
                    {activeIncident.severity}
                  </span>
                </div>
                <span className="text-[10px] text-[#929894] font-medium">
                  {activeIncident.timeAgo}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-[15px] font-bold text-[#111312] leading-snug">
                {activeIncident.title}
              </h1>

              {/* Engine Tag */}
              <div className="flex items-center gap-1.5 mt-1.5 text-[10.5px] text-[#15803D] font-medium">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Autonomous Diagnostic Synthesis · Gemini SRE Engine</span>
              </div>

              {/* Navigation Tabs */}
              <div className="flex items-center gap-4 mt-3 border-b border-[#F0F2F0] -mb-[17px] text-[11px]">
                {(['Summary', 'Timeline', 'Remediation', 'Actions'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-2.5 font-semibold transition-colors relative cursor-pointer ${
                      activeTab === tab
                        ? 'text-[#15803D]'
                        : 'text-[#606763] hover:text-[#111312]'
                    }`}
                  >
                    {tab}
                    {activeTab === tab && (
                      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#22C55E]" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Drawer Body: Tabbed Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-[#111312]">
              {activeTab === 'Summary' && (
                <div className="space-y-3">
                  {/* Section 1: Executive Summary */}
                  <div className="bg-white border border-[#E5E8E5] rounded-xl p-3 shadow-2xs">
                    <div className="flex items-center gap-1.5 mb-1.5 text-[#15803D] font-bold text-[10.5px] uppercase tracking-wider">
                      <FileText className="w-3.5 h-3.5" />
                      <span>1. Executive Summary</span>
                    </div>
                    <p className="text-[11.5px] text-[#111312] leading-relaxed">
                      {activeIncident.postMortem.executiveSummary}
                    </p>
                  </div>

                  {/* Section 2: System Impact Metrics */}
                  <div className="bg-white border border-[#E5E8E5] rounded-xl p-3 shadow-2xs">
                    <div className="flex items-center gap-1.5 mb-2 text-[#111312] font-bold text-[10.5px] uppercase tracking-wider">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#2563EB]" />
                      <span>2. System Impact Telemetry</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[11px]">
                      <div className="flex justify-between py-1 border-b border-[#F0F2F0]">
                        <span className="text-[#606763]">Target Service</span>
                        <span className="font-mono font-bold text-[#111312]">{activeIncident.postMortem.impact.service}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-[#F0F2F0]">
                        <span className="text-[#606763]">Severity Tier</span>
                        <span className="font-bold text-[#EF4444]">{activeIncident.postMortem.impact.severity}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-[#F0F2F0]">
                        <span className="text-[#606763]">Total MTTR</span>
                        <span className="font-bold text-[#15803D]">{activeIncident.postMortem.impact.duration}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-[#F0F2F0]">
                        <span className="text-[#606763]">Affected Clients</span>
                        <span className="font-medium text-[#111312]">{activeIncident.postMortem.impact.usersAffected}</span>
                      </div>
                      <div className="flex justify-between py-1 col-span-2">
                        <span className="text-[#606763]">SLO Availability Impact</span>
                        <span className="font-semibold text-[#111312]">{activeIncident.postMortem.impact.availabilityImpact}</span>
                      </div>
                    </div>
                  </div>

                  {/* Section 3: Root Cause Diagnostics */}
                  <div className="bg-white border border-[#E5E8E5] rounded-xl p-3 shadow-2xs">
                    <div className="flex items-center gap-1.5 mb-1.5 text-[#111312] font-bold text-[10.5px] uppercase tracking-wider">
                      <span className="w-3.5 h-3.5 rounded bg-[#FEF3C7] text-[#D97706] text-[9px] flex items-center justify-center font-bold">!</span>
                      <span>3. Root Cause Diagnostics</span>
                    </div>
                    <p className="text-[11.5px] text-[#334155] leading-relaxed">
                      {activeIncident.postMortem.rootCauseAnalysis}
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'Timeline' && (
                <div className="bg-white border border-[#E5E8E5] rounded-xl p-3.5 shadow-2xs">
                  <div className="flex items-center gap-1.5 mb-3 text-[#111312] font-bold text-[10.5px] uppercase tracking-wider">
                    <Clock className="w-3.5 h-3.5 text-[#6366F1]" />
                    <span>Chronological Telemetry Timeline</span>
                  </div>

                  <div className="space-y-3 relative pl-3 border-l-2 border-[#E5E8E5] ml-2">
                    {activeIncident.timeline.map((item, idx) => (
                      <div key={idx} className="relative group">
                        <div className="absolute -left-[19px] top-1 w-2.5 h-2.5 rounded-full bg-white border-2 border-[#22C55E]" />
                        <div className="flex items-baseline justify-between text-[10px] text-[#606763] mb-0.5">
                          <span className="font-mono font-bold text-[#111312]">{item.time} UTC</span>
                          <span className="px-1.5 py-0.2 rounded bg-[#F0F2F0] text-[#606763] font-semibold">{item.source}</span>
                        </div>
                        <p className="text-[11.5px] font-medium text-[#111312]">
                          {item.event}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'Remediation' && (
                <div className="space-y-3">
                  <div className="bg-white border border-[#E5E8E5] rounded-xl p-3.5 shadow-2xs">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-1.5 text-[#111312] font-bold text-[10.5px] uppercase tracking-wider">
                        <Terminal className="w-3.5 h-3.5 text-[#15803D]" />
                        <span>Remediation CLI Execution</span>
                      </div>
                      <button
                        onClick={handleCopyCode}
                        className="text-[10px] text-[#15803D] hover:underline flex items-center gap-1 font-semibold cursor-pointer"
                      >
                        {copiedCode ? <CheckCheck className="w-3 h-3 text-[#22C55E]" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>

                    <div className="bg-[#0F172A] rounded-lg p-3 font-mono text-[10.5px] text-[#E2E8F0] leading-relaxed overflow-x-auto">
                      <pre className="whitespace-pre-wrap">{activeIncident.terminalOutput}</pre>
                    </div>
                  </div>

                  <div className="bg-white border border-[#E5E8E5] rounded-xl p-3 shadow-2xs">
                    <h4 className="text-[11px] font-bold text-[#111312] mb-1.5">
                      Guardrail Validation Audit
                    </h4>
                    <p className="text-[11px] text-[#606763] leading-relaxed">
                      Safety gate verified command against deterministic whitelist. Confirmed non-destructive operation with 0% data loss probability and isolated blast radius.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'Actions' && (
                <div className="space-y-3">
                  <div className="bg-white border border-[#E5E8E5] rounded-xl p-3.5 shadow-2xs">
                    <div className="flex items-center gap-1.5 mb-2 text-[#111312] font-bold text-[10.5px] uppercase tracking-wider">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#15803D]" />
                      <span>Preventative System Measures</span>
                    </div>
                    <ul className="space-y-2 text-[11px] text-[#111312]">
                      {activeIncident.postMortem.preventativeMeasures.map((measure, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] mt-1.5 flex-shrink-0" />
                          <span className="leading-normal">{measure}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-white border border-[#E5E8E5] rounded-xl p-3.5 shadow-2xs">
                    <div className="flex items-center gap-1.5 mb-2 text-[#111312] font-bold text-[10.5px] uppercase tracking-wider">
                      <ListOrdered className="w-3.5 h-3.5 text-[#2563EB]" />
                      <span>Engineering Follow-ups</span>
                    </div>
                    <ul className="space-y-2 text-[11px] text-[#111312]">
                      {activeIncident.postMortem.actionItems.map((action, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-4 h-4 rounded bg-[#EFF6FF] text-[#2563EB] text-[9.5px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span className="leading-normal">{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* Drawer Footer Actions */}
            <div className="p-3 bg-white border-t border-[#E5E8E5] flex items-center gap-2 flex-shrink-0">
              <button
                id="copy-markdown-postmortem-btn"
                onClick={handleCopyMarkdown}
                className="flex-1 py-2 px-3 bg-white hover:bg-[#F7F8F7] border border-[#E5E8E5] text-[#111312] text-[11.5px] font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
              >
                {copied ? (
                  <>
                    <CheckCheck className="w-3.5 h-3.5 text-[#22C55E]" />
                    <span>Copied Markdown</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#606763]" />
                    <span>Copy Markdown</span>
                  </>
                )}
              </button>

              <button
                id="close-drawer-bottom-btn"
                onClick={onClose}
                className="flex-1 py-2 px-3 bg-[#111312] hover:bg-[#202422] text-white text-[11.5px] font-semibold rounded-xl transition-colors cursor-pointer shadow-2xs"
              >
                Close Drawer
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

import React, { useState, useRef, useEffect } from 'react';
import { ChevronsLeft, Sun, Moon, Shield, Key, RefreshCw, UserCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface QuickRailProps {
  onToggleTheme?: () => void;
  isDark?: boolean;
}

export const QuickRail: React.FC<QuickRailProps> = ({ onToggleTheme, isDark = false }) => {
  const [isProfileExpanded, setIsProfileExpanded] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileExpanded(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <aside
      id="quick-rail"
      className="w-[64px] flex-shrink-0 h-screen bg-white border-r border-[#E5E8E5] flex flex-col items-center justify-between py-3.5 select-none z-30 relative"
      aria-label="Navigation rail"
    >
      {/* Top section */}
      <div className="flex flex-col items-center gap-4 w-full">
        {/* Collapse button */}
        <button
          id="collapse-sidebar-btn"
          aria-label="Collapse sidebar"
          className="w-8 h-8 flex items-center justify-center text-[#606763] hover:text-[#111312] hover:bg-[#F7F8F7] rounded-lg transition-colors cursor-pointer"
        >
          <ChevronsLeft className="w-4 h-4" />
        </button>
      </div>

      {/* Middle section: Health Status Indicator & Theme */}
      <div className="flex flex-col items-center gap-5 w-full">
        {/* Vertical System Status Pill */}
        <div
          id="system-status-indicator"
          className="flex flex-col items-center justify-center py-2.5 px-1 bg-[#F0FDF4] border border-[#DCFCE7] rounded-2xl text-center w-[54px] cursor-default transition-all hover:shadow-xs"
          title="All Systems Operational"
        >
          <span className="w-2 h-2 rounded-full bg-[#22C55E] mb-1.5 animate-pulse inline-block" />
          <span className="text-[9px] font-bold text-[#15803D] uppercase tracking-wider leading-tight">
            HEALTHY
          </span>
          <span className="text-[7.5px] font-medium text-[#606763] leading-tight text-center mt-1 px-0.5">
            All Systems<br />Operational
          </span>
        </div>

        {/* Theme Toggle Pill */}
        <button
          id="theme-toggle-btn"
          onClick={onToggleTheme}
          aria-label="Toggle theme"
          className="flex items-center gap-1.5 p-1 rounded-full bg-[#F0F2F0] border border-[#E5E8E5] hover:border-[#D1D5DB] transition-all cursor-pointer"
        >
          <div className={`p-1 rounded-full ${!isDark ? 'bg-white shadow-xs text-[#F59E0B]' : 'text-[#929894]'}`}>
            <Sun className="w-3 h-3" />
          </div>
          <div className={`p-1 rounded-full ${isDark ? 'bg-[#111312] text-white shadow-xs' : 'text-[#929894]'}`}>
            <Moon className="w-3 h-3" />
          </div>
        </button>
      </div>

      {/* Bottom section: User avatar & version */}
      <div className="flex flex-col items-center gap-2.5 w-full relative" ref={profileRef}>
        {/* User avatar button */}
        <button
          id="user-profile-badge-trigger"
          onClick={() => setIsProfileExpanded((prev) => !prev)}
          className="group flex flex-col items-center cursor-pointer focus:outline-none"
          aria-expanded={isProfileExpanded}
          aria-haspopup="true"
        >
          <div className="w-9 h-9 rounded-full border-2 border-[#22C55E] p-0.5 overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 shadow-sm">
            <div className="w-full h-full rounded-full overflow-hidden bg-[#F0F2F0]">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                alt="Admin User"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLElement;
                  target.style.display = 'none';
                }}
              />
            </div>
          </div>
          <div className="flex flex-col items-center mt-1">
            <span className="text-[9.5px] font-bold text-[#111312] leading-tight text-center whitespace-nowrap">
              Admin User
            </span>
            <span className="text-[8px] text-[#929894] leading-tight text-center whitespace-nowrap">
              SRE Operator
            </span>
          </div>
        </button>

        {/* Dynamic Expandable Profile Panel */}
        <AnimatePresence>
          {isProfileExpanded && (
            <motion.div
              id="expanded-profile-popover"
              initial={{ opacity: 0, scale: 0.95, x: -16 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95, x: -16 }}
              transition={{ type: 'spring', damping: 20, stiffness: 300 }}
              className="absolute left-[70px] bottom-0 w-[280px] bg-white border border-[#E5E8E5] rounded-2xl p-4 shadow-[0_10px_25px_-5px_rgba(0,0,0,0.08),0_8px_10px_-6px_rgba(0,0,0,0.03)] z-50 flex flex-col gap-3.5"
            >
              {/* Profile Card Header */}
              <div className="flex items-center gap-3 pb-3 border-b border-[#F0F2F0]">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-[#E5E8E5] bg-[#F0F2F0] flex-shrink-0">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                    alt="Admin User"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-[13px] font-bold text-[#111312] leading-tight truncate">
                    Admin SRE Operator
                  </span>
                  <span className="text-[10px] text-[#606763] leading-none mt-0.5 truncate">
                    p.venkatsai333@gmail.com
                  </span>
                  <div className="flex items-center gap-1 mt-1.5">
                    <span className="px-1.5 py-0.5 bg-[#DCFCE7] text-[#15803D] text-[9.5px] font-bold rounded-md flex items-center gap-0.5">
                      <Shield className="w-2.5 h-2.5" />
                      Superuser
                    </span>
                  </div>
                </div>
              </div>

              {/* Duty Details & Shift Info */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-[10px] bg-[#FAFAFA] p-2 rounded-xl border border-[#F0F2F0]">
                  <div className="flex items-center gap-1.5 text-[#606763]">
                    <UserCheck className="w-3.5 h-3.5 text-[#15803D]" />
                    <span>On-Duty Shift</span>
                  </div>
                  <span className="font-bold text-[#111312]">08:00 - 16:00 UTC</span>
                </div>

                <div className="flex items-center justify-between text-[10px] bg-[#FAFAFA] p-2 rounded-xl border border-[#F0F2F0]">
                  <div className="flex items-center gap-1.5 text-[#606763]">
                    <Key className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>GCP Credentials</span>
                  </div>
                  <span className="font-semibold text-[#15803D] bg-[#ECFDF3] px-1.5 py-0.5 rounded border border-[#DCFCE7] text-[8.5px]">
                    Active Keys
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-1.5 pt-1.5 border-t border-[#F0F2F0]">
                <button className="w-full py-1.5 bg-white hover:bg-[#F7F8F7] border border-[#E5E8E5] text-[#111312] text-[11px] font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer">
                  <RefreshCw className="w-3 h-3 text-[#606763]" />
                  <span>Request Shift Handoff</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Version label */}
        <span className="text-[9.5px] text-[#929894] mt-1 font-mono">
          v1.0.0
        </span>
      </div>
    </aside>
  );
};

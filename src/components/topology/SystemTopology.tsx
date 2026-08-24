import React from 'react';
import {
  Maximize2,
  Plus,
  Scan,
  Download,
  AlertTriangle,
  Users,
  CreditCard,
  Database,
  Network,
  ShieldAlert,
  CheckCircle2,
} from 'lucide-react';
import { ActiveIncidentState } from '../../types';
import { motion } from 'motion/react';

interface SystemTopologyProps {
  activeIncident: ActiveIncidentState;
  onSelectNode?: (nodeId: string) => void;
  onInvestigate?: () => void;
}

export const SystemTopology: React.FC<SystemTopologyProps> = ({
  activeIncident,
  onInvestigate,
}) => {
  const isCheckoutIncident = activeIncident.service === 'checkout-service';
  const isUserIncident = activeIncident.service === 'user-service';
  const isDbIncident = activeIncident.service === 'postgresql';
  const isGatewayIncident = activeIncident.service === 'api-gateway';
  const isPaymentIncident = activeIncident.service === 'payment-service';

  return (
    <div
      id="topology-card"
      className="bg-white border border-[#E5E8E5] rounded-2xl p-3.5 flex flex-col justify-between shadow-[0_1px_2px_rgba(15,23,42,0.02)] relative overflow-hidden"
    >
      {/* Card Header */}
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2">
          <span className="w-5 h-5 rounded-md bg-[#F0F2F0] text-[#111312] text-[10px] font-bold flex items-center justify-center">
            1
          </span>
          <h2 className="text-[12px] font-bold text-[#111312] tracking-wider uppercase">
            DISTRIBUTED SERVICE MESH TOPOLOGY
          </h2>
          <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#ECFDF3] border border-[#DCFCE7] text-[10px] font-semibold text-[#15803D]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
            Envoy eBPF
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="view-all-services-btn"
            className="px-2.5 py-1 text-[10.5px] font-medium text-[#111312] bg-white border border-[#E5E8E5] rounded-lg hover:bg-[#F7F8F7] transition-colors cursor-pointer"
          >
            All Services (5)
          </button>
          <button
            id="fullscreen-topology-btn"
            aria-label="Fullscreen topology"
            className="p-1.5 text-[#606763] hover:text-[#111312] rounded-lg border border-[#E5E8E5] hover:bg-[#F7F8F7] transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Floating Canvas Controls */}
      <div
        id="topology-floating-controls"
        className="absolute left-5 top-14 z-10 flex flex-col gap-0.5 bg-white border border-[#E5E8E5] rounded-lg p-0.5 shadow-xs"
      >
        <button
          title="Zoom In"
          className="w-5.5 h-5.5 flex items-center justify-center text-[#606763] hover:text-[#111312] hover:bg-[#F7F8F7] rounded cursor-pointer transition-colors"
        >
          <Plus className="w-3 h-3" />
        </button>
        <button
          title="Fit View"
          className="w-5.5 h-5.5 flex items-center justify-center text-[#606763] hover:text-[#111312] hover:bg-[#F7F8F7] rounded cursor-pointer transition-colors"
        >
          <Scan className="w-3 h-3" />
        </button>
        <button
          title="Export Architecture Diagram"
          className="w-5.5 h-5.5 flex items-center justify-center text-[#606763] hover:text-[#111312] hover:bg-[#F7F8F7] rounded cursor-pointer transition-colors"
        >
          <Download className="w-3 h-3" />
        </button>
      </div>

      {/* Main Interactive Diagram Canvas */}
      <div className="relative w-full h-[210px] bg-[#FAFAFA] rounded-xl border border-[#F0F2F0] overflow-hidden flex items-center justify-center">
        {/* Symmetric Coordinate Canvas */}
        <div className="relative w-[580px] h-[210px] flex-shrink-0">
          {/* SVG Smooth Bezier Flow Connectors */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-0"
            viewBox="0 0 580 210"
          >
            <defs>
              <linearGradient id="flowCriticalGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#EF4444" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#DC2626" stopOpacity="0.9" />
              </linearGradient>

              <linearGradient id="flowWarningGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#D97706" stopOpacity="0.9" />
              </linearGradient>
            </defs>

            {/* Path 1: API Gateway (290, 46) -> Checkout (100, 84) */}
            <path
              d="M 290 46 C 290 68, 100 64, 100 84"
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M 290 46 C 290 68, 100 64, 100 84"
              fill="none"
              stroke={isCheckoutIncident ? 'url(#flowCriticalGrad)' : '#22C55E'}
              strokeWidth={isCheckoutIncident ? '2.5' : '1.5'}
              strokeDasharray={isCheckoutIncident ? '4 4' : '4 6'}
              strokeLinecap="round"
              className={isCheckoutIncident ? 'animate-pulse' : 'opacity-75'}
            />
            <circle r={isCheckoutIncident ? '3.5' : '2.5'} fill={isCheckoutIncident ? '#EF4444' : '#22C55E'}>
              <animateMotion
                dur={isCheckoutIncident ? '1.0s' : '2.2s'}
                repeatCount="indefinite"
                path="M 290 46 C 290 68, 100 64, 100 84"
              />
            </circle>

            {/* Path 2: API Gateway (290, 46) -> User Service (290, 84) */}
            <path
              d="M 290 46 L 290 84"
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M 290 46 L 290 84"
              fill="none"
              stroke={isUserIncident ? 'url(#flowWarningGrad)' : '#22C55E'}
              strokeWidth={isUserIncident ? '2.5' : '1.5'}
              strokeDasharray={isUserIncident ? '4 4' : '4 6'}
              strokeLinecap="round"
              className={isUserIncident ? 'animate-pulse' : 'opacity-75'}
            />
            <circle r={isUserIncident ? '3.5' : '2.5'} fill={isUserIncident ? '#F59E0B' : '#22C55E'}>
              <animateMotion
                dur={isUserIncident ? '1.2s' : '2.4s'}
                repeatCount="indefinite"
                path="M 290 46 L 290 84"
              />
            </circle>

            {/* Path 3: API Gateway (290, 46) -> Payment Service (480, 84) */}
            <path
              d="M 290 46 C 290 68, 480 64, 480 84"
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M 290 46 C 290 68, 480 64, 480 84"
              fill="none"
              stroke={isPaymentIncident ? 'url(#flowCriticalGrad)' : '#22C55E'}
              strokeWidth={isPaymentIncident ? '2.5' : '1.5'}
              strokeDasharray={isPaymentIncident ? '4 4' : '4 6'}
              strokeLinecap="round"
              className="opacity-75"
            />
            <circle r="2.5" fill="#22C55E">
              <animateMotion
                dur="2.5s"
                repeatCount="indefinite"
                path="M 290 46 C 290 68, 480 64, 480 84"
              />
            </circle>

            {/* Path 4: Checkout (100, 122) -> PostgreSQL DB (290, 160) */}
            <path
              d="M 100 122 C 100 142, 290 138, 290 160"
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M 100 122 C 100 142, 290 138, 290 160"
              fill="none"
              stroke={isCheckoutIncident ? 'url(#flowCriticalGrad)' : '#22C55E'}
              strokeWidth={isCheckoutIncident ? '2.5' : '1.5'}
              strokeDasharray={isCheckoutIncident ? '4 4' : '4 6'}
              strokeLinecap="round"
              className={isCheckoutIncident ? 'animate-pulse' : 'opacity-75'}
            />
            <circle r={isCheckoutIncident ? '3.5' : '2.5'} fill={isCheckoutIncident ? '#EF4444' : '#22C55E'}>
              <animateMotion
                dur={isCheckoutIncident ? '1.0s' : '2.3s'}
                repeatCount="indefinite"
                path="M 100 122 C 100 142, 290 138, 290 160"
              />
            </circle>

            {/* Path 5: User (290, 122) -> PostgreSQL DB (290, 160) */}
            <path
              d="M 290 122 L 290 160"
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M 290 122 L 290 160"
              fill="none"
              stroke={isDbIncident ? 'url(#flowWarningGrad)' : '#22C55E'}
              strokeWidth={isDbIncident ? '2.5' : '1.5'}
              strokeDasharray={isDbIncident ? '4 4' : '4 6'}
              strokeLinecap="round"
              className="opacity-75"
            />
            <circle r="2.5" fill="#22C55E">
              <animateMotion
                dur="2.4s"
                repeatCount="indefinite"
                path="M 290 122 L 290 160"
              />
            </circle>

            {/* Path 6: Payment (480, 122) -> PostgreSQL DB (290, 160) */}
            <path
              d="M 480 122 C 480 142, 290 138, 290 160"
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M 480 122 C 480 142, 290 138, 290 160"
              fill="none"
              stroke="#22C55E"
              strokeWidth="1.5"
              strokeDasharray="4 6"
              strokeLinecap="round"
              className="opacity-75"
            />
            <circle r="2.5" fill="#22C55E">
              <animateMotion
                dur="2.6s"
                repeatCount="indefinite"
                path="M 480 122 C 480 142, 290 138, 290 160"
              />
            </circle>
          </svg>

          {/* Node 1: API Gateway (Top Center) */}
          <motion.div
            id="node-api-gateway"
            whileHover={{ y: -1, scale: 1.02 }}
            style={{ left: '210px', top: '8px', width: '160px', height: '38px' }}
            className={`absolute rounded-xl px-2.5 py-1 flex items-center gap-2 cursor-pointer transition-all ${
              isGatewayIncident
                ? 'bg-[#FAF5FF] border-2 border-[#9333EA] shadow-xs'
                : 'bg-white border border-[#E5E8E5] shadow-xs hover:border-[#CBD5E1]'
            }`}
          >
            <div
              className={`w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 ${
                isGatewayIncident ? 'bg-[#F3E8FF] text-[#9333EA]' : 'bg-[#F0F2F0] text-[#111312]'
              }`}
            >
              {isGatewayIncident ? <ShieldAlert className="w-3 h-3" /> : <Network className="w-3 h-3 text-[#111312]" />}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[10.5px] font-bold text-[#111312] leading-tight truncate">
                API Gateway
              </span>
              <div className="flex items-center gap-1.5 text-[9px]">
                {isGatewayIncident ? (
                  <span className="text-[#9333EA] font-bold">WAF Active</span>
                ) : (
                  <>
                    <span className="text-[#15803D] font-bold">Nominal</span>
                    <span className="text-[#929894]">12ms</span>
                  </>
                )}
              </div>
            </div>
          </motion.div>

          {/* Node 2: Checkout Service (Middle Left) */}
          <motion.div
            id="node-checkout-service"
            onClick={onInvestigate}
            whileHover={{ y: -1, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{ left: '16px', top: '84px', width: '160px', height: '38px' }}
            title="Click to inspect post-mortem"
            className={`absolute px-2.5 py-1 rounded-xl flex items-center gap-2 cursor-pointer transition-all ${
              isCheckoutIncident
                ? 'bg-[#FFF5F5] border-2 border-[#EF4444] shadow-xs ring-2 ring-[#FEE2E2]'
                : 'bg-white border border-[#E5E8E5] shadow-xs hover:border-[#CBD5E1]'
            }`}
          >
            <div
              className={`w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 ${
                isCheckoutIncident ? 'bg-[#FEE2E2] text-[#EF4444]' : 'bg-[#F0F2F0] text-[#111312]'
              }`}
            >
              {isCheckoutIncident ? <AlertTriangle className="w-3 h-3" /> : <CheckCircle2 className="w-3 h-3 text-[#15803D]" />}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[10.5px] font-bold text-[#111312] leading-tight truncate">
                Checkout Service
              </span>
              <div className="flex items-center gap-1.5 text-[9px]">
                {isCheckoutIncident ? (
                  <span className="text-[#EF4444] font-bold tracking-tight animate-pulse">
                    CRITICAL V8 HEAP
                  </span>
                ) : (
                  <>
                    <span className="text-[#15803D] font-bold">Nominal</span>
                    <span className="text-[#929894]">14ms</span>
                  </>
                )}
              </div>
            </div>
          </motion.div>

          {/* Node 3: User Service (Middle Center) */}
          <motion.div
            id="node-user-service"
            onClick={onInvestigate}
            whileHover={{ y: -1, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{ left: '210px', top: '84px', width: '160px', height: '38px' }}
            className={`absolute px-2.5 py-1 rounded-xl flex items-center gap-2 cursor-pointer transition-all ${
              isUserIncident
                ? 'bg-[#F0F9FF] border-2 border-[#0284C7] shadow-xs ring-2 ring-[#E0F2FE]'
                : 'bg-white border border-[#E5E8E5] shadow-xs hover:border-[#CBD5E1]'
            }`}
          >
            <div
              className={`w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 ${
                isUserIncident ? 'bg-[#E0F2FE] text-[#0284C7]' : 'bg-[#F0F2F0] text-[#111312]'
              }`}
            >
              <Users className="w-3 h-3" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[10.5px] font-bold text-[#111312] leading-tight truncate">
                User Service
              </span>
              <div className="flex items-center gap-1.5 text-[9px]">
                {isUserIncident ? (
                  <span className="text-[#0284C7] font-bold">Safe Escalation</span>
                ) : (
                  <>
                    <span className="text-[#15803D] font-bold">Nominal</span>
                    <span className="text-[#929894]">18ms</span>
                  </>
                )}
              </div>
            </div>
          </motion.div>

          {/* Node 4: Payment Service (Middle Right) */}
          <motion.div
            id="node-payment-service"
            whileHover={{ y: -1, scale: 1.02 }}
            style={{ left: '400px', top: '84px', width: '160px', height: '38px' }}
            className="absolute bg-white border border-[#E5E8E5] rounded-xl px-2.5 py-1 flex items-center gap-2 shadow-xs cursor-pointer hover:border-[#CBD5E1] transition-all"
          >
            <div className="w-6 h-6 rounded-lg bg-[#F0F2F0] flex items-center justify-center flex-shrink-0 text-[#111312]">
              <CreditCard className="w-3 h-3" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[10.5px] font-bold text-[#111312] leading-tight truncate">
                Payment Service
              </span>
              <div className="flex items-center gap-1.5 text-[9px]">
                <span className="text-[#15803D] font-bold">Nominal</span>
                <span className="text-[#929894]">22ms</span>
              </div>
            </div>
          </motion.div>

          {/* Node 5: PostgreSQL Database (Bottom Center) */}
          <motion.div
            id="node-postgresql-database"
            onClick={onInvestigate}
            whileHover={{ y: -1, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{ left: '195px', top: '160px', width: '190px', height: '38px' }}
            className={`absolute px-2.5 py-1 rounded-xl flex items-center gap-2 cursor-pointer transition-all ${
              isDbIncident
                ? 'bg-[#FFFBEB] border-2 border-[#F59E0B] shadow-xs ring-2 ring-[#FEF3C7]'
                : 'bg-white border border-[#E5E8E5] shadow-xs hover:border-[#CBD5E1]'
            }`}
          >
            <div
              className={`w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 ${
                isDbIncident ? 'bg-[#FEF3C7] text-[#D97706]' : 'bg-[#F0F2F0] text-[#111312]'
              }`}
            >
              <Database className="w-3 h-3" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[10.5px] font-bold text-[#111312] leading-tight truncate">
                PostgreSQL Primary
              </span>
              <div className="flex items-center gap-1.5 text-[9px]">
                {isDbIncident ? (
                  <span className="text-[#D97706] font-bold">Pool Max (96%)</span>
                ) : (
                  <>
                    <span className="text-[#15803D] font-bold">Nominal</span>
                    <span className="text-[#929894]">5ms · Primary</span>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

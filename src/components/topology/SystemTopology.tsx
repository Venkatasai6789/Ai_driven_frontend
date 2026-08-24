import React, { useState, useEffect } from 'react';
import {
  Maximize2,
  Scan,
  X,
  Radio,
  Cpu,
  Bot,
  ShieldCheck,
  Send,
  Database,
  ArrowRight,
  Activity,
  Layers,
  AlertTriangle,
} from 'lucide-react';
import { ActiveIncidentState, TopologyEdge, TopologyNode } from '../../types';
import { motion, AnimatePresence } from 'motion/react';

interface SystemTopologyProps {
  topologyData?: {
    nodes: TopologyNode[];
    edges: TopologyEdge[];
  };
  activeIncident?: ActiveIncidentState;
  onInvestigate?: () => void;
}

interface TopologyNodeConfig {
  id: string;
  name: string;
  shortName: string;
  role: string;
  description: string;
  baseLatency: number;
  protocol: string;
  throughput: string;
  uptime: string;
  errorRate: string;
  type: 'ingress' | 'triage' | 'rag' | 'safety' | 'gate' | 'storage';
}

const TOPOLOGY_NODES_CONFIG: TopologyNodeConfig[] = [
  {
    id: 'alert-webhook',
    name: 'Alert Webhook',
    shortName: 'Alert Webhook',
    role: 'Telemetry Ingress',
    description: 'Prometheus & AlertManager HTTP ingress with HMAC signature validation.',
    baseLatency: 12,
    protocol: 'HTTPS / Webhook',
    throughput: '42 req/s',
    uptime: '99.99%',
    errorRate: '0.00%',
    type: 'ingress',
  },
  {
    id: 'normalizer',
    name: 'Normalizer & Fingerprint',
    shortName: 'Normalizer & Fingerprint',
    role: 'Triage & Deduplication',
    description: 'Generates SHA-256 incident fingerprints and normalizes schema payloads.',
    baseLatency: 8,
    protocol: 'Internal IPC',
    throughput: '38 ops/s',
    uptime: '100%',
    errorRate: '0.00%',
    type: 'triage',
  },
  {
    id: 'rag-ai-agent',
    name: 'Supabase RAG Agent',
    shortName: 'Supabase RAG Agent',
    role: 'AI Reasoning & Runbook Match',
    description: 'Cosine similarity semantic search against SOP runbook vectors in pgvector.',
    baseLatency: 38,
    protocol: 'gRPC / Gemini 2.0',
    throughput: '24 matches/s',
    uptime: '99.95%',
    errorRate: '0.01%',
    type: 'rag',
  },
  {
    id: 'fastapi-dispatcher',
    name: 'FastAPI Safety Controller',
    shortName: 'FastAPI Safety Controller',
    role: 'Deterministic Guardrails',
    description: 'Evaluates AST syntax, blast radius ceilings, and destructive command filters.',
    baseLatency: 18,
    protocol: 'FastAPI / Async REST',
    throughput: '100% Guarded',
    uptime: '100%',
    errorRate: '0.00%',
    type: 'safety',
  },
  {
    id: 'telegram-notifier',
    name: 'Telegram Approval Gate',
    shortName: 'Telegram Approval Gate',
    role: 'HITL Escalation Bot',
    description: 'Dispatches interactive Telegram approval buttons and monitors SRE sign-off.',
    baseLatency: 45,
    protocol: 'Telegram Bot API',
    throughput: '0 Pending',
    uptime: '99.98%',
    errorRate: '0.00%',
    type: 'gate',
  },
  {
    id: 'supabase-db',
    name: 'Supabase pgvector & Storage',
    shortName: 'Supabase pgvector & Storage',
    role: 'Audit Ledger & Memory',
    description: 'Persists 1536-dim embeddings, immutable incident audit log, and post-mortems.',
    baseLatency: 5,
    protocol: 'PostgreSQL / pgvector',
    throughput: '1.2k rows/s',
    uptime: '99.99%',
    errorRate: '0.00%',
    type: 'storage',
  },
];

export const SystemTopology: React.FC<SystemTopologyProps> = ({
  topologyData,
  activeIncident,
  onInvestigate,
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  // Keyboard shortcut: Escape closes expanded view
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isExpanded) {
        setIsExpanded(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isExpanded]);

  // Dynamic node fallback
  const nodesMap = new Map<string, TopologyNode>();
  if (topologyData?.nodes) {
    topologyData.nodes.forEach((n) => nodesMap.set(n.id, n));
  }

  const getNodeInfo = (config: TopologyNodeConfig) => {
    const override = nodesMap.get(config.id);
    const isServiceIncident = activeIncident?.service === config.id;
    const status = isServiceIncident
      ? 'CRITICAL'
      : override?.status || 'NOMINAL';
    const latency = isServiceIncident
      ? 480
      : override?.latency_ms || config.baseLatency;
    return {
      ...config,
      status,
      latency,
      isIncident: status === 'CRITICAL' || status === 'DEGRADED',
    };
  };

  const currentStep = activeIncident?.currentStepIndex ?? -1;
  const isIngestActive = currentStep === 0;
  const isTriageActive = currentStep === 1 || currentStep === 2;
  const isRagActive = currentStep === 1 || currentStep === 2;
  const isSafetyActive = currentStep === 3;
  const isGateActive = currentStep === 4;
  const isStorageActive = currentStep === 5;

  const isNodeActive = (id: string) => {
    if (id === 'alert-webhook' && isIngestActive) return true;
    if (id === 'normalizer' && isTriageActive) return true;
    if (id === 'rag-ai-agent' && isRagActive) return true;
    if (id === 'fastapi-dispatcher' && isSafetyActive) return true;
    if (id === 'telegram-notifier' && isGateActive) return true;
    if (id === 'supabase-db' && isStorageActive) return true;
    return false;
  };

  const nodeWebhook = getNodeInfo(TOPOLOGY_NODES_CONFIG[0]);
  const nodeNormalizer = getNodeInfo(TOPOLOGY_NODES_CONFIG[1]);
  const nodeRag = getNodeInfo(TOPOLOGY_NODES_CONFIG[2]);
  const nodeSafety = getNodeInfo(TOPOLOGY_NODES_CONFIG[3]);
  const nodeGate = getNodeInfo(TOPOLOGY_NODES_CONFIG[4]);
  const nodeStorage = getNodeInfo(TOPOLOGY_NODES_CONFIG[5]);

  const selectedNode = TOPOLOGY_NODES_CONFIG.find((n) => n.id === selectedNodeId)
    ? getNodeInfo(TOPOLOGY_NODES_CONFIG.find((n) => n.id === selectedNodeId)!)
    : null;

  const renderNodeIcon = (type: TopologyNodeConfig['type'], active: boolean, isIncident: boolean) => {
    if (isIncident) {
      return <AlertTriangle className="w-3.5 h-3.5 text-rose-600 animate-pulse" />;
    }
    switch (type) {
      case 'ingress':
        return <Radio className={`w-3.5 h-3.5 ${active ? 'text-emerald-600 animate-pulse' : 'text-[#15803D]'}`} />;
      case 'triage':
        return <Cpu className={`w-3.5 h-3.5 ${active ? 'text-indigo-600 animate-pulse' : 'text-indigo-600'}`} />;
      case 'rag':
        return <Bot className={`w-3.5 h-3.5 ${active ? 'text-teal-600 animate-pulse' : 'text-teal-600'}`} />;
      case 'safety':
        return <ShieldCheck className={`w-3.5 h-3.5 ${active ? 'text-blue-600 animate-pulse' : 'text-blue-600'}`} />;
      case 'gate':
        return <Send className={`w-3.5 h-3.5 ${active ? 'text-sky-600 animate-pulse' : 'text-sky-600'}`} />;
      case 'storage':
        return <Database className={`w-3.5 h-3.5 ${active ? 'text-emerald-600 animate-pulse' : 'text-[#15803D]'}`} />;
    }
  };

  const getNodeBadgeBg = (type: TopologyNodeConfig['type'], active: boolean, isIncident: boolean) => {
    if (isIncident) {
      return 'bg-rose-50 border border-rose-200 text-rose-700';
    }
    if (active) {
      return 'bg-emerald-100 text-emerald-700 ring-2 ring-emerald-400/50';
    }
    switch (type) {
      case 'ingress':
      case 'storage':
        return 'bg-[#ECFDF3] text-[#15803D] border border-[#DCFCE7]';
      case 'triage':
        return 'bg-[#EEF2FF] text-[#4F46E5] border border-[#E0E7FF]';
      case 'rag':
        return 'bg-[#F0FDFA] text-[#0D9488] border border-[#CCFBF1]';
      case 'safety':
        return 'bg-[#EFF6FF] text-[#2563EB] border border-[#DBEAFE]';
      case 'gate':
        return 'bg-[#F0F9FF] text-[#0284C7] border border-[#E0F2FE]';
    }
  };

  return (
    <>
      <div
        id="topology-card"
        className="bg-white border border-[#E5E8E5] rounded-2xl p-3.5 flex flex-col justify-between shadow-[0_1px_2px_rgba(15,23,42,0.02)] relative overflow-hidden transition-all"
      >
        {/* Card Header */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-md bg-[#F0F2F0] text-[#111312] text-[10px] font-bold flex items-center justify-center">
              1
            </span>
            <h2 className="text-[12px] font-bold text-[#111312] tracking-wider uppercase">
              DISTRIBUTED SERVICE MESH TOPOLOGY
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="fullscreen-topology-btn"
              onClick={() => setIsExpanded(true)}
              title="Expand Topology View"
              aria-label="Expand Topology View"
              className="p-1.5 text-[#606763] hover:text-[#111312] rounded-lg border border-[#E5E8E5] hover:bg-[#F7F8F7] transition-all cursor-pointer flex items-center gap-1.5 text-[11px] font-medium"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Expand</span>
            </button>
          </div>
        </div>

        {/* Floating Canvas Controls */}
        <div
          id="topology-floating-controls"
          className="absolute left-5 top-14 z-10 flex flex-col gap-1 bg-white/95 backdrop-blur-xs border border-[#E5E8E5] rounded-lg p-1 shadow-xs"
        >
          <button
            onClick={() => setSelectedNodeId(null)}
            title="Reset / Center View"
            className="w-6 h-6 flex items-center justify-center text-[#606763] hover:text-[#111312] hover:bg-[#F7F8F7] rounded cursor-pointer transition-colors"
          >
            <Scan className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Main Interactive Diagram Canvas */}
        <div className="relative w-full h-[216px] bg-[#FAFAFA] rounded-xl border border-[#F0F2F0] overflow-hidden flex items-center justify-center select-none">
          {/* Responsive SVG & Node Grid Container */}
          <div className="relative w-[660px] h-[200px] flex-shrink-0">
            {/* SVG Animated Flow Conduits */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none z-0"
              viewBox="0 0 660 200"
            >
              <defs>
                <linearGradient id="flowGradNominal" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#22C55E" stopOpacity="0.8" />
                  <stop offset="50%" stopColor="#10B981" stopOpacity="1" />
                  <stop offset="100%" stopColor="#22C55E" stopOpacity="0.8" />
                </linearGradient>

                <linearGradient id="flowGradActive" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.9" />
                  <stop offset="50%" stopColor="#6366F1" stopOpacity="1" />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.9" />
                </linearGradient>

                <linearGradient id="flowGradVertical" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#10B981" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#14B8A6" stopOpacity="0.9" />
                </linearGradient>

                <linearGradient id="flowGradDiagonal" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#14B8A6" stopOpacity="0.9" />
                  <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#2563EB" stopOpacity="0.9" />
                </linearGradient>
              </defs>

              {/* 1. Path: Webhook (193, 42) -> Normalizer (242, 42) */}
              <path d="M 193 42 L 242 42" fill="none" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
              <path
                d="M 193 42 L 242 42"
                fill="none"
                stroke={isIngestActive ? 'url(#flowGradActive)' : 'url(#flowGradNominal)'}
                strokeWidth={isIngestActive ? '2.5' : '1.5'}
                strokeDasharray={isIngestActive ? '4 4' : '4 6'}
                strokeLinecap="round"
                className={isIngestActive ? 'animate-pulse' : 'opacity-80'}
              />
              <circle r={isIngestActive ? '3.5' : '2.5'} fill={isIngestActive ? '#3B82F6' : '#22C55E'}>
                <animateMotion dur={isIngestActive ? '0.9s' : '1.8s'} repeatCount="indefinite" path="M 193 42 L 242 42" />
              </circle>

              {/* 2. Path: Normalizer (417, 42) -> RAG Agent (466, 42) */}
              <path d="M 417 42 L 466 42" fill="none" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
              <path
                d="M 417 42 L 466 42"
                fill="none"
                stroke={isTriageActive ? 'url(#flowGradActive)' : 'url(#flowGradNominal)'}
                strokeWidth={isTriageActive ? '2.5' : '1.5'}
                strokeDasharray={isTriageActive ? '4 4' : '4 6'}
                strokeLinecap="round"
                className={isTriageActive ? 'animate-pulse' : 'opacity-80'}
              />
              <circle r={isTriageActive ? '3.5' : '2.5'} fill={isTriageActive ? '#6366F1' : '#22C55E'}>
                <animateMotion dur={isTriageActive ? '0.9s' : '1.8s'} repeatCount="indefinite" path="M 417 42 L 466 42" />
              </circle>

              {/* 3. Path: RAG Agent (466, 52) -> FastAPI Safety Controller (193, 150) [Clean S-Curve] */}
              <path d="M 466 52 C 340 78, 260 114, 193 150" fill="none" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
              <path
                d="M 466 52 C 340 78, 260 114, 193 150"
                fill="none"
                stroke={isSafetyActive ? 'url(#flowGradActive)' : 'url(#flowGradDiagonal)'}
                strokeWidth={isSafetyActive ? '2.5' : '1.5'}
                strokeDasharray={isSafetyActive ? '4 4' : '4 6'}
                strokeLinecap="round"
                className={isSafetyActive ? 'animate-pulse' : 'opacity-75'}
              />
              <circle r={isSafetyActive ? '3.5' : '2.5'} fill={isSafetyActive ? '#2563EB' : '#14B8A6'}>
                <animateMotion dur={isSafetyActive ? '1.1s' : '2.4s'} repeatCount="indefinite" path="M 466 52 C 340 78, 260 114, 193 150" />
              </circle>

              {/* 4. Path: FastAPI Safety Controller (193, 158) -> Telegram Approval Gate (242, 158) */}
              <path d="M 193 158 L 242 158" fill="none" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
              <path
                d="M 193 158 L 242 158"
                fill="none"
                stroke={isGateActive ? 'url(#flowGradActive)' : 'url(#flowGradNominal)'}
                strokeWidth={isGateActive ? '2.5' : '1.5'}
                strokeDasharray={isGateActive ? '4 4' : '4 6'}
                strokeLinecap="round"
                className={isGateActive ? 'animate-pulse' : 'opacity-80'}
              />
              <circle r={isGateActive ? '3.5' : '2.5'} fill={isGateActive ? '#0284C7' : '#22C55E'}>
                <animateMotion dur={isGateActive ? '0.9s' : '1.8s'} repeatCount="indefinite" path="M 193 158 L 242 158" />
              </circle>

              {/* 5. Path: Telegram Approval Gate (417, 158) -> Supabase pgvector & Storage (466, 158) */}
              <path d="M 417 158 L 466 158" fill="none" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
              <path
                d="M 417 158 L 466 158"
                fill="none"
                stroke={isStorageActive ? 'url(#flowGradActive)' : 'url(#flowGradNominal)'}
                strokeWidth={isStorageActive ? '2.5' : '1.5'}
                strokeDasharray={isStorageActive ? '4 4' : '4 6'}
                strokeLinecap="round"
                className={isStorageActive ? 'animate-pulse' : 'opacity-80'}
              />
              <circle r="2.5" fill="#22C55E">
                <animateMotion dur="1.8s" repeatCount="indefinite" path="M 417 158 L 466 158" />
              </circle>

              {/* 6. Path: Supabase RAG Agent (553, 64) <-> Supabase pgvector & Storage (553, 136) [Vertical Vector Link] */}
              <path d="M 553 64 L 553 136" fill="none" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
              <path
                d="M 553 64 L 553 136"
                fill="none"
                stroke="url(#flowGradVertical)"
                strokeWidth={isRagActive ? '2.5' : '1.5'}
                strokeDasharray="4 6"
                strokeLinecap="round"
                className={isRagActive ? 'animate-pulse' : 'opacity-75'}
              />
              <circle r="2.5" fill="#10B981">
                <animateMotion dur="2.0s" repeatCount="indefinite" path="M 553 64 L 553 136" />
              </circle>
            </svg>

            {/* Row 1: Ingestion & AI Reasoning Pipeline */}
            {/* Node 1: Alert Webhook (Top-Left) */}
            <motion.div
              id="node-alert-webhook"
              onClick={() => {
                setSelectedNodeId('alert-webhook');
                if (onInvestigate) onInvestigate();
              }}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{ left: '18px', top: '18px', width: '175px', height: '48px' }}
              className={`absolute rounded-xl px-2.5 py-1.5 flex items-center gap-2 cursor-pointer transition-all ${
                selectedNodeId === 'alert-webhook'
                  ? 'bg-white border-2 border-emerald-500 shadow-md ring-2 ring-emerald-100'
                  : isNodeActive('alert-webhook')
                  ? 'bg-emerald-50/50 border-2 border-emerald-500 shadow-xs ring-2 ring-emerald-200'
                  : 'bg-white border border-[#E5E8E5] shadow-xs hover:border-[#CBD5E1]'
              }`}
            >
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${getNodeBadgeBg(
                  'ingress',
                  isNodeActive('alert-webhook'),
                  nodeWebhook.isIncident
                )}`}
              >
                {renderNodeIcon('ingress', isNodeActive('alert-webhook'), nodeWebhook.isIncident)}
              </div>
              <div className="flex flex-col min-w-0 flex-1">
                <span className="text-[11px] font-bold text-[#111312] leading-tight truncate">
                  Alert Webhook
                </span>
                <div className="flex items-center justify-between text-[9px] mt-0.5">
                  <span className="text-[#15803D] font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
                    Nominal
                  </span>
                  <span className="text-[#929894] font-mono">{nodeWebhook.latency}ms</span>
                </div>
              </div>
            </motion.div>

            {/* Node 2: Normalizer & Fingerprint (Top-Center) */}
            <motion.div
              id="node-normalizer"
              onClick={() => {
                setSelectedNodeId('normalizer');
                if (onInvestigate) onInvestigate();
              }}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{ left: '242px', top: '18px', width: '175px', height: '48px' }}
              className={`absolute rounded-xl px-2.5 py-1.5 flex items-center gap-2 cursor-pointer transition-all ${
                selectedNodeId === 'normalizer'
                  ? 'bg-white border-2 border-indigo-500 shadow-md ring-2 ring-indigo-100'
                  : isNodeActive('normalizer')
                  ? 'bg-indigo-50/50 border-2 border-indigo-500 shadow-xs ring-2 ring-indigo-200'
                  : 'bg-white border border-[#E5E8E5] shadow-xs hover:border-[#CBD5E1]'
              }`}
            >
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${getNodeBadgeBg(
                  'triage',
                  isNodeActive('normalizer'),
                  nodeNormalizer.isIncident
                )}`}
              >
                {renderNodeIcon('triage', isNodeActive('normalizer'), nodeNormalizer.isIncident)}
              </div>
              <div className="flex flex-col min-w-0 flex-1">
                <span className="text-[11px] font-bold text-[#111312] leading-tight truncate">
                  Normalizer & Finger...
                </span>
                <div className="flex items-center justify-between text-[9px] mt-0.5">
                  <span className="text-[#15803D] font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
                    Nominal
                  </span>
                  <span className="text-[#929894] font-mono">{nodeNormalizer.latency}ms</span>
                </div>
              </div>
            </motion.div>

            {/* Node 3: Supabase RAG Agent (Top-Right) */}
            <motion.div
              id="node-rag-agent"
              onClick={() => {
                setSelectedNodeId('rag-ai-agent');
                if (onInvestigate) onInvestigate();
              }}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{ left: '466px', top: '18px', width: '175px', height: '48px' }}
              className={`absolute rounded-xl px-2.5 py-1.5 flex items-center gap-2 cursor-pointer transition-all ${
                selectedNodeId === 'rag-ai-agent'
                  ? 'bg-white border-2 border-teal-500 shadow-md ring-2 ring-teal-100'
                  : isNodeActive('rag-ai-agent')
                  ? 'bg-teal-50/50 border-2 border-teal-500 shadow-xs ring-2 ring-teal-200'
                  : 'bg-white border border-[#E5E8E5] shadow-xs hover:border-[#CBD5E1]'
              }`}
            >
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${getNodeBadgeBg(
                  'rag',
                  isNodeActive('rag-ai-agent'),
                  nodeRag.isIncident
                )}`}
              >
                {renderNodeIcon('rag', isNodeActive('rag-ai-agent'), nodeRag.isIncident)}
              </div>
              <div className="flex flex-col min-w-0 flex-1">
                <span className="text-[11px] font-bold text-[#111312] leading-tight truncate">
                  Supabase RAG Agent
                </span>
                <div className="flex items-center justify-between text-[9px] mt-0.5">
                  <span className="text-[#15803D] font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
                    Nominal
                  </span>
                  <span className="text-[#929894] font-mono">{nodeRag.latency}ms</span>
                </div>
              </div>
            </motion.div>

            {/* Row 2: Safety, Gate & Persistent Storage Pipeline */}
            {/* Node 4: FastAPI Safety Controller (Bottom-Left) */}
            <motion.div
              id="node-safety-controller"
              onClick={() => {
                setSelectedNodeId('fastapi-dispatcher');
                if (onInvestigate) onInvestigate();
              }}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{ left: '18px', top: '136px', width: '175px', height: '48px' }}
              className={`absolute rounded-xl px-2.5 py-1.5 flex items-center gap-2 cursor-pointer transition-all ${
                selectedNodeId === 'fastapi-dispatcher'
                  ? 'bg-white border-2 border-blue-500 shadow-md ring-2 ring-blue-100'
                  : isNodeActive('fastapi-dispatcher')
                  ? 'bg-blue-50/50 border-2 border-blue-500 shadow-xs ring-2 ring-blue-200'
                  : 'bg-white border border-[#E5E8E5] shadow-xs hover:border-[#CBD5E1]'
              }`}
            >
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${getNodeBadgeBg(
                  'safety',
                  isNodeActive('fastapi-dispatcher'),
                  nodeSafety.isIncident
                )}`}
              >
                {renderNodeIcon('safety', isNodeActive('fastapi-dispatcher'), nodeSafety.isIncident)}
              </div>
              <div className="flex flex-col min-w-0 flex-1">
                <span className="text-[11px] font-bold text-[#111312] leading-tight truncate">
                  FastAPI Safety Controller
                </span>
                <div className="flex items-center justify-between text-[9px] mt-0.5">
                  <span className="text-[#15803D] font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
                    Nominal
                  </span>
                  <span className="text-[#929894] font-mono">{nodeSafety.latency}ms</span>
                </div>
              </div>
            </motion.div>

            {/* Node 5: Telegram Approval Gate (Bottom-Center) */}
            <motion.div
              id="node-telegram-gate"
              onClick={() => {
                setSelectedNodeId('telegram-notifier');
                if (onInvestigate) onInvestigate();
              }}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{ left: '242px', top: '136px', width: '175px', height: '48px' }}
              className={`absolute rounded-xl px-2.5 py-1.5 flex items-center gap-2 cursor-pointer transition-all ${
                selectedNodeId === 'telegram-notifier'
                  ? 'bg-white border-2 border-sky-500 shadow-md ring-2 ring-sky-100'
                  : isNodeActive('telegram-notifier')
                  ? 'bg-sky-50/50 border-2 border-sky-500 shadow-xs ring-2 ring-sky-200'
                  : 'bg-white border border-[#E5E8E5] shadow-xs hover:border-[#CBD5E1]'
              }`}
            >
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${getNodeBadgeBg(
                  'gate',
                  isNodeActive('telegram-notifier'),
                  nodeGate.isIncident
                )}`}
              >
                {renderNodeIcon('gate', isNodeActive('telegram-notifier'), nodeGate.isIncident)}
              </div>
              <div className="flex flex-col min-w-0 flex-1">
                <span className="text-[11px] font-bold text-[#111312] leading-tight truncate">
                  Telegram Approval Gate
                </span>
                <div className="flex items-center justify-between text-[9px] mt-0.5">
                  <span className="text-[#15803D] font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
                    Nominal
                  </span>
                  <span className="text-[#929894] font-mono">{nodeGate.latency}ms</span>
                </div>
              </div>
            </motion.div>

            {/* Node 6: Supabase pgvector & Storage (Bottom-Right) */}
            <motion.div
              id="node-supabase-storage"
              onClick={() => {
                setSelectedNodeId('supabase-db');
                if (onInvestigate) onInvestigate();
              }}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{ left: '466px', top: '136px', width: '175px', height: '48px' }}
              className={`absolute rounded-xl px-2.5 py-1.5 flex items-center gap-2 cursor-pointer transition-all ${
                selectedNodeId === 'supabase-db'
                  ? 'bg-white border-2 border-emerald-500 shadow-md ring-2 ring-emerald-100'
                  : isNodeActive('supabase-db')
                  ? 'bg-emerald-50/50 border-2 border-emerald-500 shadow-xs ring-2 ring-emerald-200'
                  : 'bg-white border border-[#E5E8E5] shadow-xs hover:border-[#CBD5E1]'
              }`}
            >
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${getNodeBadgeBg(
                  'storage',
                  isNodeActive('supabase-db'),
                  nodeStorage.isIncident
                )}`}
              >
                {renderNodeIcon('storage', isNodeActive('supabase-db'), nodeStorage.isIncident)}
              </div>
              <div className="flex flex-col min-w-0 flex-1">
                <span className="text-[11px] font-bold text-[#111312] leading-tight truncate">
                  Supabase pgvector & ...
                </span>
                <div className="flex items-center justify-between text-[9px] mt-0.5">
                  <span className="text-[#15803D] font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
                    Nominal
                  </span>
                  <span className="text-[#929894] font-mono">{nodeStorage.latency}ms</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Interactive Expanded Fullscreen Modal */}
      <AnimatePresence>
        {isExpanded && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/65 backdrop-blur-sm animate-in fade-in duration-200">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-6xl w-full h-[90vh] max-h-[850px] flex flex-col overflow-hidden"
            >
              {/* Modal Header */}
              <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/80">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-xs">
                    <Activity className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 leading-tight">
                      DISTRIBUTED SERVICE MESH TOPOLOGY
                    </h3>
                    <p className="text-xs text-slate-500">
                      Live Incident Response Mesh & Autonomous DAG Execution View
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="hidden sm:flex items-center gap-4 text-xs text-slate-600 bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-2xs">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="font-semibold text-slate-900">6</span>
                      <span>Active Nodes</span>
                    </div>
                    <div className="h-3 w-px bg-slate-200" />
                    <div>
                      Avg Latency: <span className="font-mono font-semibold text-slate-900">21ms</span>
                    </div>
                    <div className="h-3 w-px bg-slate-200" />
                    <div>
                      mTLS & eBPF: <span className="font-semibold text-emerald-700">Enforced</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setIsExpanded(false)}
                    title="Close Fullscreen (Esc)"
                    className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-200/60 rounded-xl transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Modal Canvas Body */}
              <div className="flex-1 p-6 bg-[#FAFAFA] overflow-auto flex flex-col justify-between items-center relative">
                {/* Large Canvas View */}
                <div className="relative w-[900px] h-[340px] flex-shrink-0 my-auto">
                  {/* High-res SVG Conduits */}
                  <svg
                    className="absolute inset-0 w-full h-full pointer-events-none z-0"
                    viewBox="0 0 900 340"
                  >
                    {/* Path 1: Webhook (245, 60) -> Normalizer (330, 60) */}
                    <path d="M 245 60 L 330 60" fill="none" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
                    <path d="M 245 60 L 330 60" fill="none" stroke="url(#flowGradNominal)" strokeWidth="2.5" strokeDasharray="6 6" strokeLinecap="round" />
                    <circle r="3.5" fill="#22C55E">
                      <animateMotion dur="1.6s" repeatCount="indefinite" path="M 245 60 L 330 60" />
                    </circle>

                    {/* Path 2: Normalizer (570, 60) -> RAG Agent (655, 60) */}
                    <path d="M 570 60 L 655 60" fill="none" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
                    <path d="M 570 60 L 655 60" fill="none" stroke="url(#flowGradNominal)" strokeWidth="2.5" strokeDasharray="6 6" strokeLinecap="round" />
                    <circle r="3.5" fill="#6366F1">
                      <animateMotion dur="1.6s" repeatCount="indefinite" path="M 570 60 L 655 60" />
                    </circle>

                    {/* Path 3: RAG Agent (655, 85) -> Safety Controller (245, 235) */}
                    <path d="M 655 85 C 490 140, 370 170, 245 235" fill="none" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
                    <path d="M 655 85 C 490 140, 370 170, 245 235" fill="none" stroke="url(#flowGradDiagonal)" strokeWidth="2.5" strokeDasharray="6 6" strokeLinecap="round" />
                    <circle r="4" fill="#2563EB">
                      <animateMotion dur="2.4s" repeatCount="indefinite" path="M 655 85 C 490 140, 370 170, 245 235" />
                    </circle>

                    {/* Path 4: Safety Controller (245, 260) -> Telegram Gate (330, 260) */}
                    <path d="M 245 260 L 330 260" fill="none" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
                    <path d="M 245 260 L 330 260" fill="none" stroke="url(#flowGradNominal)" strokeWidth="2.5" strokeDasharray="6 6" strokeLinecap="round" />
                    <circle r="3.5" fill="#0284C7">
                      <animateMotion dur="1.6s" repeatCount="indefinite" path="M 245 260 L 330 260" />
                    </circle>

                    {/* Path 5: Telegram Gate (570, 260) -> Storage (655, 260) */}
                    <path d="M 570 260 L 655 260" fill="none" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
                    <path d="M 570 260 L 655 260" fill="none" stroke="url(#flowGradNominal)" strokeWidth="2.5" strokeDasharray="6 6" strokeLinecap="round" />
                    <circle r="3.5" fill="#22C55E">
                      <animateMotion dur="1.6s" repeatCount="indefinite" path="M 570 260 L 655 260" />
                    </circle>

                    {/* Path 6: RAG Agent (775, 100) <-> Storage (775, 220) */}
                    <path d="M 775 100 L 775 220" fill="none" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
                    <path d="M 775 100 L 775 220" fill="none" stroke="url(#flowGradVertical)" strokeWidth="2.5" strokeDasharray="6 6" strokeLinecap="round" />
                    <circle r="3.5" fill="#10B981">
                      <animateMotion dur="1.8s" repeatCount="indefinite" path="M 775 100 L 775 220" />
                    </circle>
                  </svg>

                  {/* High-res Expanded Node Cards */}
                  {/* Node 1: Alert Webhook */}
                  <motion.div
                    onClick={() => setSelectedNodeId('alert-webhook')}
                    whileHover={{ scale: 1.02 }}
                    style={{ left: '10px', top: '20px', width: '235px', height: '80px' }}
                    className={`absolute bg-white rounded-xl p-3 border cursor-pointer transition-all shadow-sm ${
                      selectedNodeId === 'alert-webhook'
                        ? 'border-2 border-emerald-500 ring-4 ring-emerald-50 shadow-md'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0">
                        <Radio className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-900 truncate">Alert Webhook</span>
                          <span className="text-[10px] font-mono bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                            {nodeWebhook.latency}ms
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 truncate mt-0.5">Telemetry Ingress</p>
                        <div className="flex items-center gap-2 mt-1 text-[10px] text-emerald-700 font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          <span>42 req/s · Nominal</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Node 2: Normalizer & Fingerprint */}
                  <motion.div
                    onClick={() => setSelectedNodeId('normalizer')}
                    whileHover={{ scale: 1.02 }}
                    style={{ left: '330px', top: '20px', width: '240px', height: '80px' }}
                    className={`absolute bg-white rounded-xl p-3 border cursor-pointer transition-all shadow-sm ${
                      selectedNodeId === 'normalizer'
                        ? 'border-2 border-indigo-500 ring-4 ring-indigo-50 shadow-md'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 flex-shrink-0">
                        <Cpu className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-900 truncate">Normalizer & Fingerprint</span>
                          <span className="text-[10px] font-mono bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                            {nodeNormalizer.latency}ms
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 truncate mt-0.5">Deduplication & Triage</p>
                        <div className="flex items-center gap-2 mt-1 text-[10px] text-indigo-700 font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                          <span>SHA-256 Dedupe · Active</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Node 3: Supabase RAG Agent */}
                  <motion.div
                    onClick={() => setSelectedNodeId('rag-ai-agent')}
                    whileHover={{ scale: 1.02 }}
                    style={{ left: '655px', top: '20px', width: '235px', height: '80px' }}
                    className={`absolute bg-white rounded-xl p-3 border cursor-pointer transition-all shadow-sm ${
                      selectedNodeId === 'rag-ai-agent'
                        ? 'border-2 border-teal-500 ring-4 ring-teal-50 shadow-md'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600 flex-shrink-0">
                        <Bot className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-900 truncate">Supabase RAG Agent</span>
                          <span className="text-[10px] font-mono bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                            {nodeRag.latency}ms
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 truncate mt-0.5">Vector Search & AI Triage</p>
                        <div className="flex items-center gap-2 mt-1 text-[10px] text-teal-700 font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
                          <span>Gemini 2.0 + pgvector</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Node 4: FastAPI Safety Controller */}
                  <motion.div
                    onClick={() => setSelectedNodeId('fastapi-dispatcher')}
                    whileHover={{ scale: 1.02 }}
                    style={{ left: '10px', top: '220px', width: '235px', height: '80px' }}
                    className={`absolute bg-white rounded-xl p-3 border cursor-pointer transition-all shadow-sm ${
                      selectedNodeId === 'fastapi-dispatcher'
                        ? 'border-2 border-blue-500 ring-4 ring-blue-50 shadow-md'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-900 truncate">FastAPI Safety Controller</span>
                          <span className="text-[10px] font-mono bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                            {nodeSafety.latency}ms
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 truncate mt-0.5">Deterministic Guardrails</p>
                        <div className="flex items-center gap-2 mt-1 text-[10px] text-blue-700 font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                          <span>Zero-Blast Radius Filter</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Node 5: Telegram Approval Gate */}
                  <motion.div
                    onClick={() => setSelectedNodeId('telegram-notifier')}
                    whileHover={{ scale: 1.02 }}
                    style={{ left: '330px', top: '220px', width: '240px', height: '80px' }}
                    className={`absolute bg-white rounded-xl p-3 border cursor-pointer transition-all shadow-sm ${
                      selectedNodeId === 'telegram-notifier'
                        ? 'border-2 border-sky-500 ring-4 ring-sky-50 shadow-md'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 flex-shrink-0">
                        <Send className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-900 truncate">Telegram Approval Gate</span>
                          <span className="text-[10px] font-mono bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                            {nodeGate.latency}ms
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 truncate mt-0.5">HITL Escalation & Bot Gate</p>
                        <div className="flex items-center gap-2 mt-1 text-[10px] text-sky-700 font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
                          <span>Real-Time Callback Listener</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Node 6: Supabase pgvector & Storage */}
                  <motion.div
                    onClick={() => setSelectedNodeId('supabase-db')}
                    whileHover={{ scale: 1.02 }}
                    style={{ left: '655px', top: '220px', width: '235px', height: '80px' }}
                    className={`absolute bg-white rounded-xl p-3 border cursor-pointer transition-all shadow-sm ${
                      selectedNodeId === 'supabase-db'
                        ? 'border-2 border-emerald-500 ring-4 ring-emerald-50 shadow-md'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0">
                        <Database className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-900 truncate">Supabase pgvector & Storage</span>
                          <span className="text-[10px] font-mono bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                            {nodeStorage.latency}ms
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 truncate mt-0.5">Audit Ledger & Embeddings</p>
                        <div className="flex items-center gap-2 mt-1 text-[10px] text-emerald-700 font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          <span>Immutable Post-Mortems</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Node Inspector Panel at Bottom */}
                <div className="w-full bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
                  {selectedNode ? (
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-800">
                          <Layers className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-sm font-bold text-slate-900">{selectedNode.name}</h4>
                            <span className="px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-semibold">
                              {selectedNode.status}
                            </span>
                            <span className="text-xs font-mono text-slate-500">{selectedNode.protocol}</span>
                          </div>
                          <p className="text-xs text-slate-600 mt-0.5">{selectedNode.description}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                        <div className="flex items-center gap-4 text-xs font-mono text-slate-700 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
                          <div>
                            Throughput: <span className="font-semibold">{selectedNode.throughput}</span>
                          </div>
                          <div className="h-3 w-px bg-slate-200" />
                          <div>
                            Uptime: <span className="font-semibold">{selectedNode.uptime}</span>
                          </div>
                        </div>

                        {onInvestigate && (
                          <button
                            onClick={() => {
                              setIsExpanded(false);
                              onInvestigate();
                            }}
                            className="px-3 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg shadow-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <span>Inspect Dossier</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between text-xs text-slate-500 py-1">
                      <div className="flex items-center gap-2">
                        <Activity className="w-4 h-4 text-slate-400" />
                        <span>Select any node card above to inspect its real-time telemetry, routing budget, and active runbook bindings.</span>
                      </div>
                      <span className="font-mono text-[11px] text-slate-400">Esc to close</span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};


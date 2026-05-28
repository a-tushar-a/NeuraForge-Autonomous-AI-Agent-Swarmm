import { useState, useEffect } from "react";
import { Play, ShieldAlert, Cpu, Search, Calendar, FileJson, CheckCircle2, RefreshCw, Check } from "lucide-react";
import SwarmFlowVisualizer from "./SwarmFlowVisualizer";
import { SwarmStep } from "../types";

interface AgentStatusProps {
  isExecuting: boolean;
  currentAgentIndex: number; // 0: none, 1: Supervisor, 2: Research, 3: Analysis, 4: Generation, 5: Critic, 6: Executor
  customInstructions: Record<string, string>;
  onUpdateInstruction: (agent: string, instruction: string) => void;
  steps?: SwarmStep[];
}

export default function AgentStatus({
  isExecuting,
  currentAgentIndex,
  customInstructions,
  onUpdateInstruction,
  steps = [],
}: AgentStatusProps) {
  const [selectedAgent, setSelectedAgent] = useState<string>("Supervisor");
  const [tempInstruction, setTempInstruction] = useState(customInstructions["Supervisor"] || "");
  const [isApplied, setIsApplied] = useState<boolean>(false);

  // Keep temporary instruction state synchronized when changing agents or when the parent template updates
  useEffect(() => {
    setTempInstruction(customInstructions[selectedAgent] || "");
    setIsApplied(false);
  }, [selectedAgent, customInstructions]);

  const agentsList = [
    {
      id: "Supervisor",
      name: "Supervisor Agent",
      role: "Swarm Planner & Director",
      icon: Cpu,
      colorClass: "from-blue-600/20 to-blue-500/20 text-blue-400 border-blue-500/30",
      activeColorClass: "shadow-[0_0_20px_rgba(59,130,246,0.6)] border-blue-400/90 bg-[#0c1a30]/60 ring-1 ring-blue-500/20 text-blue-100",
      index: 1,
      capability: "Multi-Step Deconstructor, Graph Scheduler",
      tools: ["Dynamic Prompt Constructor"]
    },
    {
      id: "Research",
      name: "Research Agent",
      role: "Knowledge Retreiver & RAG Specialist",
      icon: Search,
      colorClass: "from-amber-600/20 to-amber-500/20 text-amber-400 border-amber-500/30",
      activeColorClass: "shadow-[0_0_20px_rgba(245,158,11,0.6)] border-amber-400/90 bg-[#291a0c]/60 ring-1 ring-amber-500/20 text-amber-100",
      index: 2,
      capability: "Semantic Vector Alignment, Client Document Proxy",
      tools: ["Google Search Grounding Engine", "RAG Prompt Mixer"]
    },
    {
      id: "Analysis",
      name: "Analysis Agent",
      role: "Quantitative & Structural Modeler",
      icon: Calendar,
      colorClass: "from-purple-600/20 to-purple-500/20 text-purple-400 border-purple-500/30",
      activeColorClass: "shadow-[0_0_20px_rgba(168,85,247,0.6)] border-purple-400/90 bg-[#1e0a2b]/60 ring-1 ring-purple-500/20 text-purple-100",
      index: 3,
      capability: "Data Matrix Assembler, Tabular Synthesizer",
      tools: ["Formula Compiler", "Competitor Matrix Builder"]
    },
    {
      id: "Generation",
      name: "Content Generation Agent",
      role: "Draft Compiler & Content Architect",
      icon: FileJson,
      colorClass: "from-pink-600/20 to-pink-500/20 text-pink-400 border-pink-500/30",
      activeColorClass: "shadow-[0_0_20px_rgba(236,72,153,0.6)] border-pink-400/90 bg-[#2b0a1a]/60 ring-1 ring-pink-500/20 text-pink-100",
      index: 4,
      capability: "Adaptive Style Guide Mixer, Detailed Content Engine",
      tools: ["Draft Renderer"]
    },
    {
      id: "Critic",
      name: "Critic / Validator Agent",
      role: "Quality Controller & Compliance Auditor",
      icon: ShieldAlert,
      colorClass: "from-rose-600/20 to-rose-500/20 text-rose-400 border-rose-500/30",
      activeColorClass: "shadow-[0_0_20px_rgba(244,63,94,0.6)] border-rose-400/90 bg-[#2b0a0f]/60 ring-1 ring-rose-500/20 text-rose-100",
      index: 5,
      capability: "Auditing, Self-Correction loops",
      tools: ["Friction Analyzer"]
    },
    {
      id: "Executor",
      name: "Executor / Publisher Agent",
      role: "Final Polish & Artifact Weaver",
      icon: CheckCircle2,
      colorClass: "from-emerald-600/20 to-emerald-500/20 text-emerald-400 border-emerald-500/30",
      activeColorClass: "shadow-[0_0_20px_rgba(16,185,129,0.6)] border-emerald-400/90 bg-[#0a2b16]/60 ring-1 ring-emerald-500/20 text-emerald-100",
      index: 6,
      capability: "Artifact Synthesizer, Format Fine-Tuner",
      tools: ["Final Markdown Weaver"]
    }
  ];

  const handleAgentSelect = (agentId: string) => {
    setSelectedAgent(agentId);
    setIsApplied(false);
  };

  const handleUpdate = () => {
    onUpdateInstruction(selectedAgent, tempInstruction);
    setIsApplied(true);
    setTimeout(() => {
      setIsApplied(false);
    }, 2000);
  };

  const currentActiveAgent = agentsList.find(a => a.index === currentAgentIndex);

  return (
    <div className="bg-[#16161A] border border-[#2A2A30] rounded-xl p-5 shadow-2xl h-full flex flex-col overflow-y-auto custom-scrollbar" id="agent-swarm-dashboard">
      {/* Embedded CSS for seamless lightning sweeps and pulse glows */}
      <style>{`
        @keyframes lightningScan {
          0% { transform: translateX(-150%) skewX(-20deg); opacity: 0; }
          15% { opacity: 0.6; }
          85% { opacity: 0.6; }
          100% { transform: translateX(150%) skewX(-20deg); opacity: 0; }
        }
        @keyframes activePulseGlow {
          0%, 100% { opacity: 0.3; transform: scale(0.95); }
          50% { opacity: 0.65; transform: scale(1.05); }
        }
        .lightning-scanner {
          animation: lightningScan 1.6s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        .glow-pulse-back {
          animation: activePulseGlow 1.8s ease-in-out infinite;
        }
      `}</style>

      {/* Header section */}
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#2A2A30] shrink-0">
        <div className="flex items-center gap-2">
          <Cpu className="w-5 h-5 text-emerald-400" />
          <h2 className="text-md font-semibold text-slate-100 font-sans tracking-tight">
            Swarm Live Controller
          </h2>
        </div>
        {isExecuting ? (
          <div className="flex items-center gap-1.5 text-xs bg-emerald-950/40 border border-emerald-500/20 text-emerald-400 px-2.5 py-0.5 rounded-full font-mono">
            <RefreshCw className="w-3 h-3 animate-spin" />
            <span>SWARM ACTIVE</span>
          </div>
        ) : (
          <div className="text-xs bg-[#1C1C22] border border-[#2A2A30] text-slate-400 px-2.5 py-0.5 rounded-full font-mono">
            IDLE / READY
          </div>
        )}
      </div>

      {/* Dynamic Agent Graph Pipeline Connection */}
      <div className="mb-5 shrink-0">
        <SwarmFlowVisualizer
          isExecuting={isExecuting}
          currentAgentIndex={currentAgentIndex}
          steps={steps}
        />
      </div>

      {/* Grid of nodes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-5 shrink-0">
        {agentsList.map((agent) => {
          const isActive = isExecuting && currentAgentIndex === agent.index;
          const isCompleted = isExecuting && currentAgentIndex > agent.index;
          const IconComponent = agent.icon;

          return (
            <div
              key={agent.id}
              onClick={() => handleAgentSelect(agent.id)}
              className={`relative cursor-pointer transition-all duration-300 rounded-lg p-3 overflow-hidden border flex flex-col justify-between h-[120px] ${
                isActive
                  ? agent.activeColorClass
                  : selectedAgent === agent.id
                  ? "bg-[#1C1C22] border-[#3B82F6]/50 shadow-[0_0_12px_rgba(59,130,246,0.15)] text-[#FFF]"
                  : "bg-[#0A0A0C]/50 hover:bg-[#1C1C22]/30 border-[#2A2A30]/60 text-slate-400"
              }`}
            >
              {/* Lightning scanner sweeps */}
              {isActive && (
                <>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FFF]/20 to-transparent lightning-scanner select-none pointer-events-none z-10" />
                  <div className={`absolute -inset-10 opacity-30 blur-xl glow-pulse-back select-none pointer-events-none z-0 bg-gradient-to-br ${
                    agent.id === "Supervisor" ? "from-blue-500" :
                    agent.id === "Research" ? "from-amber-500" :
                    agent.id === "Analysis" ? "from-purple-500" :
                    agent.id === "Generation" ? "from-pink-500" :
                    agent.id === "Critic" ? "from-rose-500" : "from-emerald-500"
                  } to-transparent`} />
                </>
              )}

              <div className="flex items-start justify-between relative z-10">
                <div className="flex items-center gap-2 min-w-0">
                  <div className={`p-1.5 rounded bg-[#0A0A0C] border transition-all duration-300 ${
                    isActive
                      ? 'text-[#FFF] border-[#FFF]/35 scale-105 shadow-[0_0_8px_rgba(255,255,255,0.35)]'
                      : 'text-slate-500 border-[#2A2A30]'
                  }`}>
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs font-bold text-slate-200 truncate">{agent.name}</h3>
                    <p className="text-[10px] text-slate-400 truncate">{agent.role}</p>
                  </div>
                </div>
                {/* Active Indicator LEDs */}
                {isActive && (
                  <span className="flex h-2.5 w-2.5 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10B981]"></span>
                  </span>
                )}
                {isCompleted && !isActive && (
                  <span className="text-[#10B981] font-extrabold text-sm" title="Step completed">✓</span>
                )}
              </div>

              <div className="mt-2 text-left relative z-10">
                <div className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">
                  Main Tool
                </div>
                <div className="text-[10px] font-semibold text-slate-300 mt-0.5 truncate">
                  {agent.tools[0]}
                </div>
              </div>

              {/* Selection indicator border */}
              {selectedAgent === agent.id && (
                <div className="absolute inset-x-0 bottom-0 h-0.5 bg-[#3B82F6] rounded-b-lg"></div>
              )}
            </div>
          );
        })}
      </div>

      {/* Selected Agent prompt config interface */}
      <div className="bg-[#0A0A0C] border border-[#2A2A30] p-4 rounded-lg flex flex-col min-h-[170px] flex-grow">
        {(() => {
          const matched = agentsList.find(a => a.id === selectedAgent);
          if (!matched) return null;
          return (
            <>
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></span>
                  <span className="text-xs font-bold text-slate-200 truncate">
                    Prompt Config: {matched.name}
                  </span>
                </div>
                <span 
                  className="text-[10px] font-mono text-[#3B82F6] bg-[#1C1C22] border border-[#2A2A30] px-1.5 py-0.5 rounded truncate max-w-[150px] sm:max-w-[200px] md:max-w-none"
                  title={matched.capability}
                >
                  {matched.capability}
                </span>
              </div>

              <p className="text-[10.5px] text-slate-400 pb-2.5 mb-2.5 border-b border-[#2A2A30]">
                You can fine-tune what the system instructs this agent to prioritize. Edits occur instantly before execution.
              </p>

              <textarea
                value={tempInstruction}
                onChange={(e) => setTempInstruction(e.target.value)}
                rows={3}
                className="w-full bg-[#1C1C22] border border-[#2A2A30] text-xs text-slate-300 font-sans p-2 rounded focus:outline-none focus:border-[#3B82F6] resize-none flex-grow mb-2.5 min-h-[60px]"
              />

              <div className="flex justify-end">
                <button
                  onClick={handleUpdate}
                  className={`px-3.5 py-1.5 text-[11px] rounded transition-all cursor-pointer font-semibold flex items-center gap-1.5 border shadow ${
                    isApplied 
                      ? "bg-emerald-600 border-emerald-500 text-white animate-pulse" 
                      : "bg-[#1C1C22] text-slate-200 hover:bg-[#3B82F6] hover:text-white hover:border-[#3B82F6] border-[#2A2A30]"
                  }`}
                  id={`btn-update-instruction-${selectedAgent}`}
                >
                  {isApplied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-white" />
                      <span>Instruction Applied!</span>
                    </>
                  ) : (
                    <span>Apply System Instruction</span>
                  )}
                </button>
              </div>
            </>
          );
        })()}
      </div>
    </div>
  );
}

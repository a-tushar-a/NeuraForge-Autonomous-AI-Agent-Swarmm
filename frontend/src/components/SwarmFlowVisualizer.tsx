import { Cpu, Search, Calendar, FileJson, ShieldAlert, CheckCircle2, Server, ArrowRight } from "lucide-react";
import { SwarmStep } from "../types";

interface SwarmFlowVisualizerProps {
  isExecuting: boolean;
  currentAgentIndex: number; // 1: Supervisor, 2: Research, 3: Analysis, etc.
  steps?: SwarmStep[];
}

export default function SwarmFlowVisualizer({
  isExecuting,
  currentAgentIndex,
  steps = [],
}: SwarmFlowVisualizerProps) {
  const nodes = [
    {
      id: "Supervisor",
      name: "Supervisor",
      label: "Planner",
      index: 1,
      icon: Cpu,
      color: "rgb(59, 130, 246)", // blue
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/35",
      activeColor: "shadow-[0_0_15px_rgba(59,130,246,0.5)] border-blue-400 bg-blue-900/20 text-blue-100",
      stroke: "#3B82F6",
    },
    {
      id: "Research",
      name: "Research",
      label: "RAG & Search",
      index: 2,
      icon: Search,
      color: "rgb(245, 158, 11)", // amber
      bgColor: "bg-amber-500/10",
      borderColor: "border-amber-500/35",
      activeColor: "shadow-[0_0_15px_rgba(245,158,11,0.5)] border-amber-400 bg-amber-900/20 text-amber-100",
      stroke: "#F59E0B",
    },
    {
      id: "Analysis",
      name: "Analysis",
      label: "Compute",
      index: 3,
      icon: Calendar,
      color: "rgb(168, 85, 247)", // purple
      bgColor: "bg-purple-500/10",
      borderColor: "border-purple-500/35",
      activeColor: "shadow-[0_0_15px_rgba(168,85,247,0.5)] border-purple-400 bg-purple-900/20 text-purple-100",
      stroke: "#A855F7",
    },
    {
      id: "Generation",
      name: "Generation",
      label: "Drafting",
      index: 4,
      icon: FileJson,
      color: "rgb(236, 72, 153)", // pink
      bgColor: "bg-pink-500/10",
      borderColor: "border-pink-500/35",
      activeColor: "shadow-[0_0_15px_rgba(236,72,153,0.5)] border-pink-400 bg-pink-900/20 text-pink-100",
      stroke: "#EC4899",
    },
    {
      id: "Critic",
      name: "Critic",
      label: "Auditor",
      index: 5,
      icon: ShieldAlert,
      color: "rgb(244, 63, 94)", // rose
      bgColor: "bg-rose-500/10",
      borderColor: "border-rose-500/35",
      activeColor: "shadow-[0_0_15px_rgba(244,63,94,0.5)] border-rose-400 bg-rose-900/20 text-rose-100",
      stroke: "#F43F5E",
    },
    {
      id: "Executor",
      name: "Executor",
      label: "Synthesizer",
      index: 6,
      icon: CheckCircle2,
      color: "rgb(16, 185, 129)", // emerald
      bgColor: "bg-emerald-500/10",
      borderColor: "border-emerald-500/35",
      activeColor: "shadow-[0_0_15px_rgba(16,185,129,0.5)] border-emerald-400 bg-emerald-900/20 text-emerald-100",
      stroke: "#10B981",
    },
  ];

  return (
    <div className="bg-[#111114] border border-[#222] rounded-xl p-4 shadow-xl flex flex-col w-full text-left font-sans">
      <style>{`
        @keyframes pathdash {
          to {
            stroke-dashoffset: -40;
          }
        }
        .flow-animated-line {
          stroke-dasharray: 8, 4;
          animation: pathdash 2s linear infinite;
        }
        @keyframes pulseRing {
          0% { transform: scale(0.95); opacity: 0.5; }
          50% { transform: scale(1.1); opacity: 0.8; }
          100% { transform: scale(0.95); opacity: 0.5; }
        }
        .active-pulse-ring {
          animation: pulseRing 2s ease-in-out infinite;
        }
      `}</style>

      <div className="flex items-center justify-between mb-4 border-b border-[#222] pb-2">
        <div className="flex items-center gap-2">
          <Server className="w-4 h-4 text-indigo-400" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
            Node Routing Pipeline
          </h3>
        </div>
        {isExecuting ? (
          <div className="flex items-center gap-1.5 text-[10px] text-amber-400 font-mono">
            <span className="w-2 h-2 rounded-full bg-amber-400 active-pulse-ring shrink-0"></span>
            <span>TRANSMITTING DATA packets</span>
          </div>
        ) : (
          <div className="text-[10px] text-slate-500 font-mono">
            COORDINATION STATIC • LINK STABLE
          </div>
        )}
      </div>

      {/* SVG Flow Canvas for Desktop/Tablet */}
      <div className="relative overflow-x-auto select-none py-2 shrink-0 hidden md:block">
        <div className="absolute inset-0 z-0">
          <svg className="w-full h-full min-w-[700px]" style={{ overflow: "visible" }}>
            <defs>
              <linearGradient id="primaryGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#10B981" stopOpacity="0.8" />
              </linearGradient>
            </defs>

            {/* Connecting paths */}
            {nodes.slice(0, -1).map((node, i) => {
              const nextNode = nodes[i + 1];
              const fromX = i * 115 + 45;
              const toX = (i + 1) * 115 + 45;
              const y = 30;

              const isPassed = !isExecuting || currentAgentIndex > node.index;
              const isActiveConnection = isExecuting && currentAgentIndex === nextNode.index;

              return (
                <g key={i}>
                  {/* Base track */}
                  <line
                    x1={fromX}
                    y1={y}
                    x2={toX}
                    y2={y}
                    stroke={isPassed ? node.stroke : "#222"}
                    strokeWidth="1.5"
                    strokeOpacity={isPassed ? "0.6" : "0.3"}
                  />
                  {/* Dynamic packet glow dashes */}
                  {isActiveConnection && (
                    <line
                      x1={fromX}
                      y1={y}
                      x2={toX}
                      y2={y}
                      stroke="url(#primaryGrad)"
                      strokeWidth="2.5"
                      className="flow-animated-line"
                    />
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Floating interactive node components */}
        <div className="relative z-10 flex items-center justify-between gap-2 min-w-[700px] px-2">
          {nodes.map((node) => {
            const isActive = isExecuting && currentAgentIndex === node.index;
            const isCompleted = !isActive && (!isExecuting || currentAgentIndex > node.index);
            const Icon = node.icon;

            const matchingStep = steps.find((s) => s.agent === node.id || (node.id === "Supervisor" && s.agent as string === "Supervisor"));
            const durationMs = matchingStep?.durationMs;

            return (
              <div
                key={node.id}
                className="flex flex-col items-center gap-1.5 w-[100px] shrink-0"
              >
                {/* Visual Ring */}
                <div className="relative">
                  {isActive && (
                    <div
                      className="absolute -inset-1.5 rounded-full blur-sm opacity-50 active-pulse-ring"
                      style={{ backgroundColor: node.color }}
                    />
                  )}
                  <div
                    className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-500 bg-[#0C0C0F]  ${
                      isActive
                        ? node.borderColor + " scale-110 shadow-lg text-white"
                        : isCompleted
                        ? "border-[#222] hover:border-slate-700"
                        : "border-[#1A1A1F] opacity-40"
                    }`}
                    style={{
                      borderColor: isActive
                        ? node.color
                        : isCompleted
                        ? `${node.color}50`
                        : undefined,
                      boxShadow: isActive ? `0 0 15px ${node.color}50` : undefined,
                    }}
                  >
                    <Icon
                      className="w-5 h-5 transition-transform"
                      style={{
                        color: isActive || isCompleted ? node.color : "#4F4F5A",
                      }}
                    />
                  </div>
                </div>

                {/* Node info labels */}
                <div className="text-center">
                  <p
                    className={`text-[10.5px] font-bold ${
                      isActive
                        ? "text-slate-100"
                        : isCompleted
                        ? "text-slate-300"
                        : "text-slate-600"
                    }`}
                  >
                    {node.name}
                  </p>
                  <p className="text-[8.5px] text-slate-500 font-mono tracking-wide leading-none mt-0.5 uppercase">
                    {isActive
                      ? "PROCESSING"
                      : isCompleted && durationMs
                      ? `${durationMs}ms`
                      : node.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Visual Timeline fallback for Mobile widths */}
      <div className="flex flex-col gap-3 md:hidden">
        {nodes.map((node, i) => {
          const isActive = isExecuting && currentAgentIndex === node.index;
          const isCompleted = !isActive && (!isExecuting || currentAgentIndex > node.index);
          const Icon = node.icon;

          return (
            <div
              key={node.id}
              className={`flex items-center gap-3 p-2.5 rounded-lg border transition-all ${
                isActive
                  ? "bg-[#1C1C22] border-blue-500/50"
                  : isCompleted
                  ? "bg-[#0A0A0C]/50 border-[#222]"
                  : "opacity-40 border-transparent bg-transparent"
              }`}
            >
              <div
                className="p-1.5 rounded-lg border bg-[#0C0C0F]"
                style={{
                  borderColor: isActive || isCompleted ? node.color : "transparent",
                  color: isActive || isCompleted ? node.color : "#4F4F5A",
                }}
              >
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 text-left min-w-0">
                <p className="text-xs font-bold text-slate-205">{node.name}</p>
                <p className="text-[9px] text-slate-500 font-mono uppercase">
                  {isActive ? "Executing sub-thread active..." : isCompleted ? "Completed task chunk" : node.label}
                </p>
              </div>
              {isActive && (
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping"></div>
              )}
              {isCompleted && (
                <span className="text-emerald-500 font-bold text-xs">✓</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

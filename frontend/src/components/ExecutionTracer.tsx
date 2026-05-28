import { useState } from "react";
import { SwarmExecutionResult, SwarmStep } from "../types";
import { Info, BarChart2, ShieldAlert, CheckCircle2, ChevronRight, Copy, Terminal, Database, BookOpen, Layers, RefreshCw } from "lucide-react";

interface ExecutionTracerProps {
  result: SwarmExecutionResult | null;
  isExecuting: boolean;
}

function CustomMarkdownRenderer({ text }: { text: string }) {
  if (!text) return null;

  const lines = text.split("\n");
  let inCodeBlock = false;
  let codeContent: string[] = [];

  return (
    <div className="space-y-3 text-xs leading-relaxed font-sans text-slate-350">
      {lines.map((line, idx) => {
        if (line.trim().startsWith("```")) {
          if (inCodeBlock) {
            inCodeBlock = false;
            const content = codeContent.join("\n");
            codeContent = [];
            return (
              <pre key={idx} className="bg-slate-950 border border-slate-800 rounded-lg p-3 font-mono text-[11px] text-emerald-400 overflow-x-auto whitespace-pre my-3 text-left">
                <code>{content}</code>
              </pre>
            );
          } else {
            inCodeBlock = true;
            return null;
          }
        }

        if (inCodeBlock) {
          codeContent.push(line);
          return null;
        }

        if (line.startsWith("# ")) {
          return <h1 key={idx} className="text-lg font-bold text-slate-100 pt-3 pb-1 border-b border-slate-800 font-sans text-left">{line.slice(2)}</h1>;
        }
        if (line.startsWith("## ")) {
          return <h2 key={idx} className="text-md font-bold text-slate-100 pt-3 pb-0.5 font-sans text-left">{line.slice(3)}</h2>;
        }
        if (line.startsWith("### ")) {
          return <h3 key={idx} className="text-sm font-bold text-slate-200 pt-2 pb-0.5 font-sans text-left">{line.slice(4)}</h3>;
        }

        if (line.startsWith("- ") || line.startsWith("* ")) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-2 text-left">
              <span className="text-emerald-500 mt-1 shrink-0">•</span>
              <span>{formatBoldText(line.slice(2))}</span>
            </div>
          );
        }

        const matchNum = line.match(/^(\d+)\.\s(.*)/);
        if (matchNum) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-2 text-left">
              <span className="text-emerald-400 font-mono font-bold">{matchNum[1]}.</span>
              <span>{formatBoldText(matchNum[2])}</span>
            </div>
          );
        }

        if (line.trim() === "---") {
          return <hr key={idx} className="border-slate-800 my-4" />;
        }

        if (line.trim() === "") return <div key={idx} className="h-1" />;

        return <p key={idx} className="text-left">{formatBoldText(line)}</p>;
      })}
    </div>
  );
}

function formatBoldText(line: string) {
  const parts = line.split(/\*\*([^*]+)\*\*/g);
  return parts.map((part, i) => {
    if (i % 2 === 1) {
      return <strong key={i} className="text-slate-100 font-bold">{part}</strong>;
    }
    return part;
  });
}

export default function ExecutionTracer({ result, isExecuting }: ExecutionTracerProps) {
  const [activeTab, setActiveTab] = useState<"supervisor" | "pipeline" | "memory" | "vector" | "artifact">("artifact");
  const [selectedStepIndex, setSelectedStepIndex] = useState<number>(0);
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  if (isExecuting) {
    return (
      <div className="bg-[#16161A] border border-[#2A2A30] rounded-xl p-6 shadow-2xl flex-1 flex flex-col items-center justify-center text-center h-[400px]">
        <div className="flex flex-col items-center gap-3">
          <RefreshCw className="w-8 h-8 text-[#3B82F6] animate-spin" />
          <h3 className="text-sm font-semibold text-slate-200">Swarm orchestrator starting up...</h3>
          <p className="text-xs text-slate-500 max-w-sm">
            Supervisor is distributing sub-tasks. Research Agent is gathering references and fetching data.
          </p>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="bg-[#16161A] border border-[#2A2A30] rounded-xl p-6 shadow-2xl flex flex-col items-center justify-center text-center h-[400px] bg-[#16161A]/50" id="artifact-explorer-placeholder">
        <Layers className="w-10 h-10 text-slate-705 mb-3" />
        <h3 className="text-sm font-semibold text-slate-300">No Swarm Execution Found</h3>
        <p className="text-xs text-slate-500 max-w-sm mt-1">
          Type or select a task proposal in the console, configure your knowledge base, and launch the NeuraForge swarm to visualize execution traces.
        </p>
      </div>
    );
  }

  const { tasks = [], steps = [], sharedMemory = {}, vectorMemory = [], finalArtifact = "" } = result;

  return (
    <div className="bg-[#16161A] border border-[#2A2A30] rounded-xl p-5 shadow-2xl flex flex-col h-full" id="execution-tracer-details">
      {/* Navigation tabs bar */}
      <div className="flex flex-wrap gap-1.5 border-b border-[#2A2A30] pb-3 mb-4 shrink-0">
        {[
          { id: "artifact", name: "Final Output Artifact", icon: BookOpen },
          { id: "pipeline", name: "Agent Step Trace", icon: Terminal },
          { id: "supervisor", name: "Supervisor Plan", icon: Layers },
          { id: "memory", name: "Shared Key-Value Memory", icon: Database },
          { id: "vector", name: "Vector Index DB", icon: Info },
        ].map((tab) => {
          const TabIcon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 py-1.5 px-3.5 text-xs font-semibold rounded-lg border cursor-pointer transition-all ${
                activeTab === tab.id
                  ? "bg-[#1C1C22] text-[#FFF] border-[#2A2A30] shadow-sm"
                  : "bg-[#0A0A0C]/40 text-slate-400 hover:bg-[#1C1C22]/30 border-[#2A2A30]/50"
              }`}
              id={`tab-btn-${tab.id}`}
            >
              <TabIcon className={`w-3.5 h-3.5 ${activeTab === tab.id ? "text-[#3B82F6]" : "text-slate-500"}`} />
              {tab.name}
            </button>
          );
        })}
      </div>

      {/* Tab content area */}
      <div className="flex-1 overflow-y-auto min-h-[300px]">
        {/* TAB 1: FINAL ARTIFACT */}
        {activeTab === "artifact" && (
          <div className="space-y-4" id="final-artifact-viewer">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-slate-400 font-mono flex items-center gap-1.5 bg-[#0A0A0C] border border-[#2A2A30] px-2.5 py-1 rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                COMPILED SUCCESS • NF9 VAULT VERIFIED
              </span>
              <button
                onClick={() => handleCopy(finalArtifact)}
                className="flex items-center gap-1.5 py-1 px-3 text-[11px] font-semibold text-slate-305 bg-[#1C1C22] hover:bg-[#2A2A30] rounded border border-[#2A2A30] transition-all cursor-pointer"
                id="btn-copy-artifact"
              >
                <Copy className="w-3 h-3 text-[#3B82F6]" />
                {isCopied ? "Copied!" : "Copy Report Markdown"}
              </button>
            </div>

            <div className="bg-[#0A0A0C] border border-[#2A2A30] rounded-xl p-5 md:p-6 shadow-inner font-sans leading-relaxed text-slate-300">
              <CustomMarkdownRenderer text={finalArtifact} />
            </div>
          </div>
        )}

        {/* TAB 2: PIPELINE STEPS */}
        {activeTab === "pipeline" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-full" id="pipeline-trace-panel">
            {/* Step selection sidebar */}
            <div className="md:col-span-1 space-y-2 border-r border-[#2A2A30] pr-2">
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 font-mono text-left">
                Log Timeline ({steps.length} entries)
              </div>
              {steps.map((step, idx) => {
                const isSelected = selectedStepIndex === idx;
                return (
                  <div
                    key={idx}
                    onClick={() => setSelectedStepIndex(idx)}
                    className={`cursor-pointer border p-3 rounded-lg flex items-center justify-between transition-all ${
                      isSelected
                        ? "bg-[#1C1C22] text-[#FFF] border-[#2A2A30] shadow-md"
                        : "bg-[#0A0A0C]/40 text-slate-400 hover:bg-[#1C1C22]/30 border-[#2A2A30]/50"
                    }`}
                  >
                    <div className="min-w-0 text-left">
                      <div className="flex items-center gap-1.5 font-mono">
                        <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? "bg-[#3B82F6]" : "bg-slate-600"}`}></span>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{step.agent} Agent</span>
                      </div>
                      <h4 className="text-xs font-semibold truncate text-slate-205 mt-1 font-sans">
                        {step.title}
                      </h4>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-600 ml-1 shrink-0" />
                  </div>
                );
              })}
            </div>

            {/* Step output display pane */}
            <div className="md:col-span-2 flex flex-col bg-[#0A0A0C] border border-[#2A2A30] rounded-xl p-4 overflow-hidden h-full">
              {(() => {
                const step = steps[selectedStepIndex];
                if (!step) return <p className="text-slate-400 text-xs p-5">Select a pipeline node to view logs.</p>;
                return (
                  <div className="space-y-3 h-full overflow-y-auto flex-1">
                    <div className="flex items-center justify-between pb-2 border-b border-[#2A2A30]">
                      <div className="text-left">
                        <span className="text-[11px] font-mono font-bold text-[#3B82F6] block uppercase animate-pulse">
                          {step.agent} Output Matrix
                        </span>
                        <h4 className="text-xs font-bold text-slate-205">{step.title}</h4>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 bg-[#1C1C22] border border-[#2A2A30] px-2 py-0.5 rounded">
                        Duration: {step.durationMs}ms
                      </span>
                    </div>

                    {step.groundingUrls && step.groundingUrls.length > 0 && (
                      <div className="bg-[#1C1C22]/60 border border-[#2A2A30] rounded-lg p-2.5 mt-2 text-left">
                        <div className="text-[10px] font-bold text-slate-400 tracking-wider uppercase flex items-center gap-1.5">
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse"></span>
                          Web Grounding Citations Resolved
                        </div>
                        <ul className="text-[10.5px] text-orange-300 list-disc list-inside mt-1.5 space-y-1 font-mono">
                          {step.groundingUrls.slice(0, 5).map((url, i) => (
                            <li key={i} className="truncate">
                              <a href={url} target="_blank" rel="noreferrer" className="hover:underline transition-all">
                                {url}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="pt-2 text-xs text-slate-300">
                      <CustomMarkdownRenderer text={step.output} />
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        )}

        {/* TAB 3: SUPERVISOR */}
        {activeTab === "supervisor" && (
          <div className="space-y-4" id="supervisor-plan-details">
            <div className="bg-[#0A0A0C] border border-[#2A2A30] rounded-xl p-4 flex gap-3 text-xs text-slate-450 leading-relaxed max-w-2xl text-left">
              <Layers className="w-5 h-5 text-[#3B82F6] shrink-0 font-sans" />
              <div>
                <p className="font-bold text-slate-200 mb-0.5">Hierarchical Planner Strategy</p>
                The Supervisor parses your high-level goal and schedules these dynamic task definitions sequence mapping parameters. Each specialized sub-agent is triggered with exact context bounds.
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {tasks.map((task, i) => (
                <div key={i} className="bg-[#0A0A0C] border border-[#2A2A30] rounded-lg p-3 flex flex-col justify-between text-left">
                  <div className="flex items-start justify-between pb-2 border-b border-[#2A2A30]">
                    <span className="text-[10px] font-bold text-[#3B82F6] font-mono">
                      STEP {task.index} / {tasks.length}
                    </span>
                    <span className="text-[11px] font-bold text-slate-355 font-sans border border-[#2A2A30] bg-[#1C1C22] px-2 py-0.5 rounded">
                      {task.agent} Agent
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-100 mt-2">{task.title}</h4>
                  <p className="text-[11px] text-slate-400 mt-1 font-sans leading-relaxed">
                    {task.instruction}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: SHARED KV MEMORY */}
        {activeTab === "memory" && (
          <div className="space-y-4" id="shared-memory-panel">
            <div className="bg-[#0A0A0C] border border-[#2A2A30] rounded-xl p-4 flex gap-3 text-xs text-slate-450 max-w-2xl text-left">
              <Database className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <p className="font-bold text-slate-200 mb-0.5 font-sans">Short-Term In-Memory Shared Cache</p>
                Variables and outputs committed to the swarm's working register during thread cycles. This prevents hallucinations and coordinates step boundaries.
              </div>
            </div>

            <div className="bg-[#0A0A0C] border border-[#2A2A30] rounded-xl overflow-hidden max-w-4xl">
              <table className="w-full text-left text-xs text-slate-300 border-collapse">
                <thead className="bg-[#1C1C22] border-b border-[#2A2A30] text-[11px] uppercase tracking-wider font-mono text-slate-400">
                  <tr>
                    <th className="p-3">Variable Key</th>
                    <th className="p-3">Stored Context Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2A2A30]/50 font-mono text-[11px] text-left">
                  {Object.keys(sharedMemory).map((key) => (
                    <tr key={key} className="hover:bg-[#1C1C22]/30">
                      <td className="p-3 font-semibold text-[#3B82F6]">{key}</td>
                      <td className="p-3 text-slate-300 truncate max-w-[400px]" title={sharedMemory[key]}>
                        {sharedMemory[key]}
                      </td>
                    </tr>
                  ))}
                  {Object.keys(sharedMemory).length === 0 && (
                    <tr>
                      <td colSpan={2} className="p-6 text-center text-slate-500 font-sans">
                        No variables currently allocated to register.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: VECTOR VAULT */}
        {activeTab === "vector" && (
          <div className="space-y-4" id="vector-vault-panel">
            <div className="bg-[#0A0A0C] border border-[#2A2A30] rounded-xl p-4 flex gap-3 text-xs text-slate-450 max-w-2xl text-left">
              <Info className="w-5 h-5 text-[#3B82F6] shrink-0" />
              <div>
                <p className="font-bold text-slate-200 mb-0.5">Vector Store Embeddings Monitor</p>
                Demonstrates how NeuraForge caches conceptual thoughts and contextual documents into a PGVector database. These coordinate long-term memory checks and similarity matching.
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-5xl">
              {vectorMemory.map((item) => (
                <div key={item.id} className="bg-[#0A0A0C] border border-[#2A2A30] rounded-lg p-3.5 space-y-2 hover:border-[#3B82F6]/50 transition-colors text-left">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] bg-[#1C1C22] border border-[#2A2A30] text-slate-400 px-2 py-0.5 rounded-full font-mono">
                      {item.id}
                    </span>
                    <span className="text-[10px] font-bold font-mono text-[#3B82F6] bg-blue-950/20 px-2 py-0.5 rounded border border-blue-900/30">
                      {item.tag}
                    </span>
                  </div>
                  <p className="text-[11px] font-mono text-slate-300 leading-relaxed">
                    {item.value}
                  </p>
                </div>
              ))}
              {vectorMemory.length === 0 && (
                <div className="md:col-span-2 text-center p-6 text-slate-500 font-sans border-2 border-dashed border-[#2A2A30] rounded-lg">
                  Vector cache register idle. Launch a task to see dimensions populate.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

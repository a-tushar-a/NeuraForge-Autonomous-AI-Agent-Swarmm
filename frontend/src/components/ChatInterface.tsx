import { useState, FormEvent } from "react";
import { Send, Zap, Clock, AlertCircle, Sparkles, BookOpen, History, Trash2, ArrowRight } from "lucide-react";
import { ChatMessage, SwarmExecutionResult, SwarmHistoryItem } from "../types";

interface ChatInterfaceProps {
  chatMessages: ChatMessage[];
  isExecuting: boolean;
  onRunSwarm: (taskText: string) => void;
  onSelectSavedExecution: (result: SwarmExecutionResult) => void;
  error?: string;
  history: SwarmHistoryItem[];
  onDeleteHistoryItem: (id: string) => void;
  onClearHistory: () => void;
}

export default function ChatInterface({
  chatMessages,
  isExecuting,
  onRunSwarm,
  onSelectSavedExecution,
  error,
  history,
  onDeleteHistoryItem,
  onClearHistory,
}: ChatInterfaceProps) {
  const [inputText, setInputText] = useState("");
  const [consoleTab, setConsoleTab] = useState<"live" | "history">("live");

  const sampleTasks = [
    {
      label: "📈 Startup Launch Plan",
      desc: "Develop a launch strategy and competitive analysis for an organic kombucha microbrewery in Toronto.",
      text: "Develop a comprehensive market launch plan, pricing analysis, and competitive product analysis for an organic kombucha microbrewery startup seeking to capture market share in Toronto."
    },
    {
      label: "💻 System Software Spec",
      desc: "Draft a modern Redis cluster scaling plan, data tables, list key risks and failover criteria.",
      text: "Draft a production configuration specification and architectural design for scaling a Redis cluster database system. Outline keyspaces, failover metrics, replication topologies, and critique scaling risks."
    },
    {
      label: "🎨 Product Copy Campaign",
      desc: "Generate targeted web marketing copy, design specifications, and validator review logs for smart eyeglasses.",
      text: "Create a rich web product landing page pitch and features copy campaign for 'AeroGaze AI Smart Eyeglasses'. Outline target customer research benchmarks, price tables, design layout concepts, and evaluate quality checks."
    }
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isExecuting) return;
    onRunSwarm(inputText.trim());
    setInputText("");
  };

  const handleTemplateClick = (text: string) => {
    if (isExecuting) return;
    setInputText(text);
  };

  return (
    <div className="bg-[#16161A] border border-[#2A2A30] rounded-xl p-5 shadow-2xl h-full flex flex-col" id="swarm-chat-interface">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#2A2A30] shrink-0">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-emerald-400" />
          <h2 className="text-md font-semibold text-slate-100 font-sans tracking-tight">
            Swarm Control Console
          </h2>
        </div>
        <div className="text-[10px] font-mono text-slate-400 bg-[#0A0A0C] border border-[#2A2A30] px-2 py-0.5 rounded">
          MODEL: gemini-3.5-flash
        </div>
      </div>

      {/* Tab Selectors */}
      <div className="flex bg-[#0A0A0C] border border-[#2A2A30] p-1 rounded-lg mb-4 text-xs font-semibold shrink-0" id="swarm-console-tab-selector">
        <button
          type="button"
          onClick={() => setConsoleTab("live")}
          className={`flex-1 py-1.5 px-3 rounded-md transition-all cursor-pointer flex items-center justify-center gap-1.5 select-none ${
            consoleTab === "live"
              ? "bg-[#1C1C22] text-white shadow-sm"
              : "text-slate-400 hover:text-slate-200"
          }`}
          id="tab-btn-live"
        >
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          Live Console
        </button>
        <button
          type="button"
          onClick={() => setConsoleTab("history")}
          className={`flex-1 py-1.5 px-3 rounded-md transition-all cursor-pointer flex items-center justify-center gap-1.5 relative select-none ${
            consoleTab === "history"
              ? "bg-[#1C1C22] text-white shadow-sm"
              : "text-slate-400 hover:text-slate-200"
          }`}
          id="tab-btn-history"
        >
          <History className="w-3.5 h-3.5 text-blue-400" />
          Execution History
          {history.length > 0 && (
            <span className="bg-[#3B82F6]/25 text-[#3B82F6] border border-[#3B82F6]/30 text-[9px] px-1.5 py-0.2 rounded-full font-mono font-bold">
              {history.length}
            </span>
          )}
        </button>
      </div>

      {/* Main Terminal Input / Proposal Picker */}
      <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
        {consoleTab === "live" ? (
          <div className="space-y-4 flex-1 overflow-y-auto pr-1">
            <div>
              <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                Task Templates (Instant Try)
              </h3>
              <div className="grid grid-cols-1 gap-2.5">
                {sampleTasks.map((task, idx) => (
                  <div
                    key={idx}
                    onClick={() => handleTemplateClick(task.text)}
                    className={`bg-[#0A0A0C]/60 p-3 rounded-lg border border-[#2A2A30] hover:border-[#3B82F6] cursor-pointer transition-all ${
                      isExecuting ? "opacity-50 cursor-not-allowed" : "hover:bg-[#1C1C22]/20"
                    }`}
                  >
                    <div className="text-xs font-bold text-slate-200">{task.label}</div>
                    <div className="text-[10.5px] text-slate-400 mt-1 font-sans">{task.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dynamic Activity/Execution Log stream */}
            <div className="space-y-3 pt-2 flex-1 flex flex-col min-h-[220px]">
              <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 font-mono">
                Terminal Conversation Log
              </h3>

              <div className="bg-[#0A0A0C] border border-[#2A2A30] p-4 rounded-xl font-mono text-xs text-slate-300 flex-1 overflow-y-auto space-y-3.5 shadow-inner">
                {chatMessages.length === 0 ? (
                  <div className="text-slate-500 text-center py-6 font-sans">
                    Console idle. Submit a task template or type a custom request to power the swarm.
                  </div>
                ) : (
                  chatMessages.map((msg) => (
                    <div key={msg.id} className="space-y-1 text-left">
                      <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono">
                        <span className={`font-semibold ${msg.role === "user" ? "text-blue-400" : "text-emerald-400"}`}>
                          [{msg.role.toUpperCase()}]
                        </span>
                        <span>{new Date(msg.timestamp).toLocaleTimeString()}</span>
                      </div>
                      <p className="text-[11.5px] text-slate-300 font-sans whitespace-pre-line leading-relaxed">
                        {msg.text}
                      </p>

                      {msg.isExecuting && (
                        <div className="mt-2.5 flex items-center gap-2 text-emerald-400 font-bold bg-emerald-950/20 border border-emerald-900/30 p-2 rounded text-[11px] font-mono">
                          <Zap className="w-3.5 h-3.5 animate-bounce shrink-0" />
                          <span>Coordinating Supervisor parameters. Swarm agents executing in sequence.</span>
                        </div>
                      )}

                      {msg.swarmResult && (
                        <div className="mt-3 bg-[#16161A] border border-[#2A2A30] rounded-lg p-3 space-y-2 font-sans">
                          <div className="flex items-center justify-between text-[11px] text-slate-400">
                            <span className="flex items-center gap-1 font-mono">
                              <Clock className="w-3.5 h-3.5 text-emerald-400" />
                              Duration: {msg.swarmResult.totalDurationMs}ms
                            </span>
                            <span className="bg-emerald-950 text-emerald-400 px-1.5 py-0.2 rounded font-mono border border-emerald-900/30 text-[10px]">
                              TRACE COMPLETED
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => onSelectSavedExecution(msg.swarmResult!)}
                            className="w-full text-center py-1.5 px-3 bg-[#3B82F6] hover:bg-blue-500 text-white font-semibold text-xs rounded-lg transition-all shadow cursor-pointer flex items-center justify-center gap-1.5"
                          >
                            <BookOpen className="w-3.5 h-3.5" />
                            Explore Compiled Trace Results
                          </button>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col flex-1 min-h-0">
            <div className="flex items-center justify-between mb-3 shrink-0">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-tight">
                SAVED PROCESS TRACES ({history.length})
              </span>
              {history.length > 0 && (
                <button
                  type="button"
                  onClick={onClearHistory}
                  className="text-[10px] text-red-400 hover:text-red-355 transition-colors uppercase font-mono font-bold flex items-center gap-1 cursor-pointer bg-[#1C1C22] border border-[#2A2A30] px-2 py-0.5 rounded"
                >
                  <Trash2 className="w-3 h-3" />
                  Clear All
                </button>
              )}
            </div>

            <div className="flex-1 overflow-y-auto pr-1 space-y-2.5 custom-scrollbar pb-2">
              {history.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 border border-dashed border-[#2A2A30] rounded-xl bg-[#0A0A0C]/30 my-auto">
                  <History className="w-8 h-8 text-slate-700 mb-2" />
                  <p className="text-xs font-semibold text-slate-400">No Swarm History Yet</p>
                  <p className="text-[10px] text-slate-500 mt-1 max-w-[220px]">
                    Submit tasks in the console. Every successful collaborative swarm execution is automatically persisted here.
                  </p>
                </div>
              ) : (
                history.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => onSelectSavedExecution(item.result)}
                    className="bg-[#0A0A0C]/80 border border-[#2A2A30] hover:border-slate-700 p-3.5 rounded-xl cursor-pointer transition-all flex flex-col gap-2.5 group relative"
                  >
                    <div className="flex items-start justify-between gap-1.5">
                      <span className="text-[10px] font-mono text-slate-500 text-left">
                        {new Date(item.timestamp).toLocaleDateString()} {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteHistoryItem(item.id);
                        }}
                        className="text-slate-600 hover:text-red-400 p-1 rounded hover:bg-[#1C1C22]/80 opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                        title="Delete saved execution"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-xs font-medium text-slate-200 line-clamp-2 leading-relaxed text-left">
                      {item.task}
                    </p>

                    <div className="flex items-center justify-between pt-2 border-t border-[#2A2A30]/50 text-[10px] font-mono leading-none">
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/20 px-2 py-0.5 rounded border border-emerald-900/30">
                        {item.result.steps?.length || 0} Nodes Involved
                      </span>
                      <span className="text-[#3B82F6] group-hover:underline flex items-center gap-1">
                        Load Trace
                        <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {error && (
        <div className="flex items-start gap-2 text-red-400 text-xs bg-red-950/30 p-3 rounded-lg border border-red-900 mb-3 shrink-0">
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <div className="font-sans leading-relaxed">
            <span className="font-bold">Error:</span> {error}
          </div>
        </div>
      )}

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="mt-4 shrink-0" id="prompt-sender-form">
        <div className="relative">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={isExecuting}
            placeholder={isExecuting ? "Executing active swarm thread..." : "Type custom task definition..."}
            className="w-full bg-[#0A0A0C] border border-[#2A2A30] hover:border-slate-700 focus:border-[#3B82F6] rounded-xl py-3 pl-3.5 pr-12 text-xs text-slate-100 placeholder-slate-500 focus:outline-none transition-all font-sans"
            id="chat-input-field"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || isExecuting}
            className={`absolute right-2 top-2 p-2 rounded-lg transition-all ${
              !inputText.trim() || isExecuting
                ? "bg-slate-900 text-[#4B5563] cursor-not-allowed"
                : "bg-[#3B82F6] hover:bg-blue-500 text-white cursor-pointer shadow-md shadow-blue-950"
            }`}
            id="btn-send-task"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </form>
    </div>
  );
}

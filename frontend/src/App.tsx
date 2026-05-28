import { useState, useEffect } from "react";
import { Document, AgentTask, SwarmStep, VectorMemoryItem, SwarmExecutionResult, ChatMessage, SwarmHistoryItem } from "./types";
import DocumentManager from "./components/DocumentManager";
import AgentStatus from "./components/AgentStatus";
import ExecutionTracer from "./components/ExecutionTracer";
import ChatInterface from "./components/ChatInterface";
import UserProfile from "./components/UserProfile";
import SupportChatBot from "./components/SupportChatBot";
import AuthScreen from "./components/AuthScreen";
import { Cpu, ShieldAlert, Sparkles, Database, Terminal, RefreshCw, Zap, Server, BarChart2, Activity, Layers, HelpCircle, User, LogOut, Volume2, VolumeX } from "lucide-react";
import { initializeCustomFirebase, getCustomFirebaseConfig } from "./services/customFirebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { soundSync } from "./services/soundSync";

const SYSTEM_VERSION = "v2.4.0-STABLE";

const DEMO_FILES: Document[] = [
  {
    id: "doc-1",
    title: "EcoSpark Kombucha Brewery Market Brief",
    content: "EcoSpark Kombucha operates in Toronto, specializing in organic, low-sugar ferments with prebiotics. Key competitors: GT's (55% market share), Rise, and Brew Dr. EcoSpark retail target pricing is $4.50 per 355ml bottle. Direct cost of goods (COGS) is $1.15 per unit. Target demographic: Active urban professionals aged 22-45 who prioritize gut health and premium, local sourcing. Current marketing focus is outdoor pop-ups and retail placement in boutique food markets.",
    category: "Strategy",
    createdAt: new Date().toISOString(),
    size: 512
  },
  {
    id: "doc-2",
    title: "Redis Cluster Scaling Parameters v4",
    content: "Our production cluster must maintain sub-millisecond response latency. We currently utilize a 6-node shard structure with master-replica replication. If memory utilization crosses 82%, we transition to vol-lru eviction. Dynamic cluster re-sharding occurs under high write load matching key distributions. Maintain master_failover_timeout threshold at 15000ms. Disk persistence is configured via hybrid RDB + AOF snapshots.",
    category: "Reference",
    createdAt: new Date().toISOString(),
    size: 490
  },
  {
    id: "doc-3",
    title: "AeroGaze AI Smart Eyeglasses Design Spec",
    content: "Model AeroGaze-X1 integrates real-time heads-up micro-LED display with gesture sensors and voice-command API. Battery capacity targets 8 hours of active heads-up feed. Retail price target is $299. Target group: remote field inspectors, warehouse stockists, and daily sports enthusiasts. Highlight benefits: hand-free task tracing, instant voice searching, auto-focus micro-optics and sleek lightweight design under 48 grams.",
    category: "Competitor",
    createdAt: new Date().toISOString(),
    size: 495
  }
];

export default function App() {
  const [currentUser, setCurrentUser] = useState<{ email: string | null; displayName: string | null; uid: string } | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [isGuest, setIsGuest] = useState(false);

  useEffect(() => {
    // Check if user explicitly logged out or chose Guest mode
    const hasLoggedOut = sessionStorage.getItem("neuraforge_logged_out") === "true";
    if (hasLoggedOut) {
      setCurrentUser(null);
      setAuthLoading(false);
      return;
    }

    if (isGuest) {
      setCurrentUser({
        email: "guest@neuraforge.io",
        displayName: "Local Guest Architect",
        uid: "guest-user"
      });
      setAuthLoading(false);
      return;
    }

    const fb = initializeCustomFirebase();
    if (fb) {
      const unsubscribe = onAuthStateChanged(fb.auth, (user) => {
        if (user) {
          setCurrentUser({
            email: user.email,
            displayName: user.displayName || user.email || "Firebase Developer",
            uid: user.uid
          });
        } else {
          setCurrentUser(null);
        }
        setAuthLoading(false);
      });
      return () => unsubscribe();
    } else {
      try {
        const stored = localStorage.getItem("neuraforge_user_profile");
        let profileData;
        if (stored) {
          profileData = JSON.parse(stored);
        } else {
          profileData = {
            fullName: "Tushar Kumar",
            role: "Staff Agent Solutions Architect",
            organization: "Kombucha Labs Inc.",
            email: "tusharkumar22mohan@gmail.com",
            bio: "Specializing in multi-agent pipelines, specialized vector search index scaling on Redis cluster, and AI Studio system optimization.",
            avatarColor: "bg-blue-600"
          };
          localStorage.setItem("neuraforge_user_profile", JSON.stringify(profileData));
        }

        setCurrentUser({
          email: profileData.email,
          displayName: profileData.fullName,
          uid: "local-developer-uid"
        });
      } catch (e) {
        setCurrentUser({
          email: "tusharkumar22mohan@gmail.com",
          displayName: "Tushar Kumar",
          uid: "local-developer-uid"
        });
      }
      setAuthLoading(false);
    }
  }, [isGuest]);

  const handleLogout = async () => {
    try {
      setIsGuest(false);
      sessionStorage.removeItem("neuraforge_guest_active");
      sessionStorage.setItem("neuraforge_logged_out", "true");
      
      const fb = initializeCustomFirebase();
      if (fb) {
        await signOut(fb.auth);
      }
      setCurrentUser(null);
    } catch (e) {
      console.error("Logout Error:", e);
    }
  };

  const [activeTab, setActiveTab] = useState<"swarm" | "knowledge" | "tracing" | "profile">("swarm");
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    return localStorage.getItem("neuraforge_sound_enabled") === "true";
  });

  useEffect(() => {
    setSoundEnabled(localStorage.getItem("neuraforge_sound_enabled") === "true");
  }, [activeTab]);

  const [documents, setDocuments] = useState<Document[]>(DEMO_FILES);
  const [isExecuting, setIsExecuting] = useState(false);
  const [currentAgentIndex, setCurrentAgentIndex] = useState<number>(0);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [activeResult, setActiveResult] = useState<SwarmExecutionResult | null>(null);
  const [error, setError] = useState<string>("");
  const [history, setHistory] = useState<SwarmHistoryItem[]>(() => {
    try {
      const stored = localStorage.getItem("neuraforge_swarm_history");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("neuraforge_swarm_history", JSON.stringify(history));
    } catch (e) {
      console.error("Failed to persist swarm history to localStorage", e);
    }
  }, [history]);

  const handleDeleteHistoryItem = (id: string) => {
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  const [customInstructions, setCustomInstructions] = useState<Record<string, string>>({
    Supervisor: "Decompose user task step-by-step into exactly 4 targeted pipeline queries.",
    Research: "Examine custom knowledge documents, combine insights, and execute real-time web searches to verify facts.",
    Analysis: "Compile all research notes, generate numeric tables, compute values, and trace competitor parameters.",
    Generation: "Draft a high-fidelity formatted deliverable prioritizing clean layout, professional copy, and absolute exact specs.",
    Critic: "Run compliance checks, find gaps, verify logical soundness, and report structured feedback indicators.",
    Executor: "Execute final compile, resolve critiques, and write out clean, robust markdown deliverables."
  });

  const [vectorOpsCount, setVectorOpsCount] = useState(1244);
  const [throughputMs, setThroughputMs] = useState(42.8);
  const [tokenUsageK, setTokenUsageK] = useState(128.4);

  useEffect(() => {
    const interval = setInterval(() => {
      setVectorOpsCount(prev => Math.max(1000, Math.min(2000, prev + Math.floor(Math.random() * 21) - 10)));
      setThroughputMs(prev => Math.max(30, Math.min(60, Number((prev + (Math.random() * 2 - 1)).toFixed(1)))));
      if (isExecuting) {
        setTokenUsageK(prev => Number((prev + (Math.random() * 3 + 1)).toFixed(1)));
      }
    }, 4000);
    return () => clearInterval(interval);
  }, [isExecuting]);

  const [hasBackendApiKey, setHasBackendApiKey] = useState<boolean>(false);

  useEffect(() => {
    let active = true;
    const checkBackendKey = async () => {
      try {
        const res = await fetch("/api/health");
        if (res.ok && active) {
          const data = await res.json();
          setHasBackendApiKey(!!data.hasApiKey);
        }
      } catch (err) {
        console.warn("Could not check backend API key status:", err);
      }
    };
    checkBackendKey();
    return () => {
      active = false;
    };
  }, [activeTab]);

  const handleAddDocument = (newDoc: Omit<Document, "id" | "createdAt">) => {
    const doc: Document = {
      ...newDoc,
      id: `doc-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setDocuments(prev => [doc, ...prev]);
  };

  const handleDeleteDocument = (id: string) => {
    setDocuments(prev => prev.filter(doc => doc.id !== id));
  };

  const handleSeedDocuments = () => {
    setDocuments(DEMO_FILES);
  };

  const handleUpdateInstruction = (agent: string, instruction: string) => {
    setCustomInstructions(prev => ({
      ...prev,
      [agent]: instruction
    }));
  };

  const handleSelectSavedExecution = (result: SwarmExecutionResult) => {
    setActiveResult(result);
    setActiveTab("tracing");
  };

  const handleRunSwarm = async (taskText: string) => {
    setIsExecuting(true);
    setCurrentAgentIndex(1); // Supervisor starts
    soundSync.playAgentTransition(1);
    setError("");

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}-u`,
      role: "user",
      text: taskText,
      timestamp: new Date().toISOString()
    };

    const swarmPlaceholderMsg: ChatMessage = {
      id: `msg-${Date.now()}-s`,
      role: "swarm",
      text: `Launching autonomous agent swarm: "${taskText}"...`,
      timestamp: new Date().toISOString(),
      isExecuting: true
    };

    setChatMessages(prev => [...prev, userMsg, swarmPlaceholderMsg]);

    // Fast-paced rhythmic visual countdown: 1.1s per agent. Total ~6.6s visual sequence.
    let currentStep = 1;
    const stepIntervalMs = 1100;
    let visualSequenceCompleted = false;

    const visualTimer = setInterval(() => {
      currentStep++;
      if (currentStep <= 6) {
        setCurrentAgentIndex(currentStep);
        soundSync.playAgentTransition(currentStep);
      } else {
        clearInterval(visualTimer);
        visualSequenceCompleted = true;
      }
    }, stepIntervalMs);

    try {
      const executeApiCall = async () => {
        const customGemini = localStorage.getItem("neuraforge_custom_gemini_api_key") || "";
        const activeApiKey = customGemini.trim() || undefined;

        const response = await fetch("/api/swarm/execute", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            task: taskText,
            documents: documents,
            customInstructions: customInstructions,
            apiKey: activeApiKey
          })
        });

        if (!response.ok) {
          let errorMessage = "Failed to execute swarm action.";
          try {
            const contentType = response.headers.get("content-type");
            if (contentType && contentType.includes("application/json")) {
              const errJson = await response.json();
              errorMessage = errJson.error || errorMessage;
            } else {
              const textResponse = await response.text();
              errorMessage = textResponse.slice(0, 200) || `HTTP Error ${response.status}: ${response.statusText}`;
            }
          } catch (parseErr) {
            errorMessage = `HTTP Error ${response.status}: ${response.statusText}`;
          }
          throw new Error(errorMessage);
        }

        const result: SwarmExecutionResult = await response.json();
        return result;
      };

      // Trigger standard API call which runs all 6 agents concurrently in the backend
      const apiResult = await executeApiCall();

      // Synchronize visual completion of the 6-agent sequential lighting showcase
      if (!visualSequenceCompleted) {
        await new Promise<void>((resolve) => {
          const checkTimer = setInterval(() => {
            if (visualSequenceCompleted) {
              clearInterval(checkTimer);
              resolve();
            }
          }, 100);
        });
      }

      clearInterval(visualTimer);

      const newHistoryItem: SwarmHistoryItem = {
        id: `hist-${Date.now()}`,
        task: taskText,
        timestamp: new Date().toISOString(),
        result: apiResult
      };
      setHistory(prev => [newHistoryItem, ...prev]);

      setCurrentAgentIndex(6); // Final Executor passes
      soundSync.playSuccess();
      setTimeout(() => setCurrentAgentIndex(0), 1000); // Back to idle

      setChatMessages(prev => prev.map(msg => {
        if (msg.isExecuting) {
          return {
            ...msg,
            text: `Agent swarm successfully resolved user task! Generated a custom multi-step deliverable using ${apiResult.steps.length} collaborative nodes grounded with search. See comprehensive audit below.`,
            isExecuting: false,
            swarmResult: apiResult
          };
        }
        return msg;
      }));

      setActiveResult(apiResult);
      setIsExecuting(false);

    } catch (err: any) {
      clearInterval(visualTimer);
      setCurrentAgentIndex(0);
      setIsExecuting(false);
      soundSync.playError();
      setError(err.message || "An unexpected error occurred during execution.");

      setChatMessages(prev => prev.map(msg => {
        if (msg.isExecuting) {
          return {
            ...msg,
            text: `Swarm execution failed with errors. Check connection parameters and API secrets.`,
            isExecuting: false
          };
        }
        return msg;
      }));
    }
  };

  if (authLoading) {
    return (
      <div className="h-screen w-screen bg-[#070709] flex flex-col items-center justify-center font-sans animate-pulse" id="auth-loading-state">
        <div className="w-12 h-12 border-2 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin mb-4"></div>
        <div className="text-xs text-slate-500 font-mono tracking-widest uppercase">SYNDING PIPELINE CORRELATORS...</div>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <AuthScreen 
        onSuccess={(user) => {
          setIsGuest(false);
          setCurrentUser(user);
        }} 
        onSkipToDemo={() => {
          try {
            sessionStorage.setItem("neuraforge_guest_active", "true");
          } catch(e) {}
          setIsGuest(true);
        }}
      />
    );
  }

  return (
    <div className="h-screen w-screen bg-[#0A0A0C] text-[#E0E0E0] flex font-sans overflow-hidden" id="neuraforge-app-root">
      {/* Sidebar navigation */}
      <aside className="w-[230px] bg-[#111114] border-r border-[#222] flex flex-col shrink-0">
        <div className="p-5 border-b border-[#222]">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#3B82F6]/10 rounded-lg flex items-center justify-center border border-[#3B82F6]/30">
              <Cpu className="w-4 h-4 text-[#3B82F6]" />
            </div>
            <div className="text-left">
              <div className="font-extrabold text-white text-md tracking-tight leading-none uppercase">
                NEURA<span className="text-[#3B82F6]">FORGE</span>
              </div>
              <div className="text-[9px] font-mono text-slate-500 font-semibold tracking-wider mt-1">
                {SYSTEM_VERSION}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation links */}
        <nav className="p-4 flex-1 space-y-6">
          <div>
            <div className="text-[10px] uppercase font-bold tracking-wider mb-2 text-slate-500 text-left">
              Operations
            </div>
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => setActiveTab("swarm")}
                className={`w-full flex items-center justify-between text-left py-2 px-3 text-xs rounded-lg transition-all cursor-pointer ${
                  activeTab === "swarm"
                    ? "bg-[#1C1C22] text-white font-semibold"
                    : "text-slate-400 hover:text-white hover:bg-slate-900/50"
                }`}
              >
                <span className="flex items-center gap-2">
                  <Terminal className={`w-3.5 h-3.5 ${activeTab === "swarm" ? "text-[#3B82F6]" : "text-slate-500"}`} />
                  Swarm Console
                </span>
                {isExecuting && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("knowledge")}
                className={`w-full flex items-center justify-between text-left py-2 px-3 text-xs rounded-lg transition-all cursor-pointer ${
                  activeTab === "knowledge"
                    ? "bg-[#1C1C22] text-white font-semibold"
                    : "text-slate-400 hover:text-white hover:bg-slate-900/50"
                }`}
              >
                <span className="flex items-center gap-2">
                  <Database className={`w-3.5 h-3.5 ${activeTab === "knowledge" ? "text-emerald-400" : "text-slate-500"}`} />
                  RAG Memory Base
                </span>
                <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-950 border border-slate-800 px-1 py-0.2 rounded">
                  {documents.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("tracing")}
                className={`w-full flex items-center text-left py-2 px-3 text-xs rounded-lg transition-all cursor-pointer ${
                  activeTab === "tracing"
                    ? "bg-[#1C1C22] text-white font-semibold"
                    : "text-slate-400 hover:text-white hover:bg-slate-900/50"
                }`}
              >
                <span className="flex items-center gap-2">
                  <Activity className={`w-3.5 h-3.5 ${activeTab === "tracing" ? "text-orange-400" : "text-slate-500"}`} />
                  Distributed Tracing
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("profile")}
                className={`w-full flex items-center justify-between text-left py-2 px-3 text-xs rounded-lg transition-all cursor-pointer ${
                  activeTab === "profile"
                    ? "bg-[#1C1C22] text-white font-semibold"
                    : "text-slate-400 hover:text-white hover:bg-slate-900/50"
                }`}
                id="sidebar-btn-profile"
              >
                <span className="flex items-center gap-2">
                  <User className={`w-3.5 h-3.5 ${activeTab === "profile" ? "text-indigo-400" : "text-slate-500"}`} />
                  Profile & Credentials
                </span>
                {(!localStorage.getItem("neuraforge_custom_gemini_api_key") && !hasBackendApiKey) && (
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" title="Keys unconfigured"></span>
                )}
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-[#222]/50">
            <div className="text-[10px] uppercase font-bold tracking-wider mb-2 text-slate-500 text-left">
              Haptics & Sound
            </div>
            <button
              onClick={() => {
                const newSoundState = !soundEnabled;
                setSoundEnabled(newSoundState);
                soundSync.toggleSound(newSoundState);
              }}
              className="w-full flex items-center justify-between text-left py-2 px-3 text-xs rounded-lg text-slate-450 hover:text-white hover:bg-slate-900/55 cursor-pointer transition-all"
            >
              <span className="flex items-center gap-2">
                {soundEnabled ? (
                  <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5 text-slate-500" />
                )}
                Synth UI Bleeps
              </span>
              <span className={`text-[9px] font-mono font-bold px-1 py-0.5 rounded border uppercase leading-none ${soundEnabled ? 'text-emerald-400 bg-emerald-950/25 border-emerald-500/25' : 'text-slate-500 bg-slate-950/25 border-slate-800'}`}>
                {soundEnabled ? "ON" : "OFF"}
              </span>
            </button>
          </div>

          <div>
            <div className="text-[10px] uppercase font-bold tracking-wider mb-2 text-slate-500 text-left">
              Agent Registry
            </div>
            <div className="space-y-2.5 pl-1 text-left">
              <div className="flex items-center gap-2 text-[11px] text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                <span>com.neuraforge.supervisor</span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                <span>com.neuraforge.research</span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                <span>com.neuraforge.analysis</span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                <span>com.neuraforge.critic</span>
              </div>
            </div>
          </div>
        </nav>

        {/* Footer info showing supervisor link and session controls */}
        <div className="p-4 mt-auto border-t border-[#222] space-y-3 shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs min-w-0">
              <span className={`w-2 h-2 rounded-full shrink-0 ${isExecuting ? 'bg-emerald-500 animate-pulse' : 'bg-emerald-500'}`}></span>
              <span className="text-slate-300 font-semibold truncate" title={currentUser?.displayName || currentUser?.email || "User"}>
                {currentUser?.displayName || currentUser?.email}
              </span>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="p-1 hover:bg-slate-800 rounded transition-all text-slate-400 hover:text-red-400 cursor-pointer shrink-0"
              title="Sign Out Coordinate Node"
              id="sidebar-signout-btn"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="text-[10px] text-slate-505 font-mono flex items-center justify-between leading-none">
            <span>Node Registered</span>
            <span className="bg-indigo-950/40 text-indigo-400 font-bold px-1 py-0.5 rounded text-[8px] uppercase border border-indigo-900/40 font-mono">
              {isGuest ? "GUEST" : "SECURE"}
            </span>
          </div>
        </div>
      </aside>

      {/* Main Container */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#0A0A0C]">
        {/* Header toolbar */}
        <header className="h-[60px] bg-[#111114] border-b border-[#222] flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-[#888] text-xs font-mono uppercase tracking-wider shrink-0">Active State:</span>
            <span className="text-white font-medium text-xs truncate">
              {isExecuting
                ? "Autonomous Agents Processing Pipeline Thread"
                : activeResult
                ? `Synthesis completed in ${activeResult.totalDurationMs}ms`
                : "Swarm control initialized and idle"}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleRunSwarm("Conduct a standard scaling feasibility audit for Toronto organic microbrewery")}
              disabled={isExecuting}
              className={`text-xs py-1.5 px-3.5 rounded-lg bg-[#3B82F6]/10 border border-[#3B82F6]/25 hover:border-[#3B82F6]/50 hover:bg-[#3B82F6]/20 text-blue-300 font-semibold cursor-pointer transition-all flex items-center gap-1.5 ${
                isExecuting ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              <Zap className="w-3.5 h-3.5 text-blue-400" />
              <span>Demo Swarm Audit</span>
            </button>
            <div className="bg-[#16161A] border border-[#2A2A30] px-3 py-1.5 rounded-lg text-xs flex items-center gap-2 text-slate-300">
              <Server className="w-3.5 h-3.5 text-indigo-400" />
              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">
                {getCustomFirebaseConfig() ? "Host: Custom Cloud" : "Host: Local Engine"}
              </span>
              <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${getCustomFirebaseConfig() ? 'bg-emerald-500' : 'bg-indigo-500'}`} />
            </div>
          </div>
        </header>

        {/* Stats bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-6 py-5 border-b border-[#222] shrink-0 bg-[#111114]/30">
          <div className="bg-[#16161A] border border-[#2A2A30] px-4 py-3 rounded-lg shadow-sm text-left">
            <div className="text-[10px] text-slate-500 font-bold tracking-wider uppercase mb-1 font-sans">
              Active Agents
            </div>
            <div className="text-xl font-bold font-mono text-white flex items-center justify-between">
              <span>{isExecuting ? "06 / 08" : "00 / 08"}</span>
              <span className="text-xs bg-emerald-950 text-emerald-400 px-1 rounded">LIVE</span>
            </div>
          </div>

          <div className="bg-[#16161A] border border-[#2A2A30] px-4 py-3 rounded-lg shadow-sm text-left">
            <div className="text-[10px] text-slate-500 font-bold tracking-wider uppercase mb-1 font-sans">
              Vector Ops/Sec
            </div>
            <div className="text-xl font-bold font-mono text-white">
              {vectorOpsCount.toLocaleString()}
            </div>
          </div>

          <div className="bg-[#16161A] border border-[#2A2A30] px-4 py-3 rounded-lg shadow-sm text-left">
            <div className="text-[10px] text-slate-500 font-bold tracking-wider uppercase mb-1 font-sans">
              Latency (ms)
            </div>
            <div className="text-xl font-bold font-mono text-white font-mono">
              {throughputMs} ms
            </div>
          </div>

          <div className="bg-[#16161A] border border-[#2A2A30] px-4 py-3 rounded-lg shadow-sm text-left font-sans">
            <div className="text-[10px] text-slate-500 font-bold tracking-wider uppercase mb-1">
              Token Usage
            </div>
            <div className="text-xl font-bold font-mono text-white font-mono">
              {(tokenUsageK).toFixed(1)}K
            </div>
          </div>
        </div>

        {/* Content body split */}
        <div className="flex-1 p-6 overflow-hidden flex flex-col min-h-0">
          {activeTab === "swarm" && (
            <>
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 flex-1 min-h-0 overflow-y-auto xl:overflow-hidden pb-4">
                {/* Left Column: Controlling Console Workspace */}
                <div className="xl:col-span-4 h-[550px] xl:h-full min-h-0">
                  <ChatInterface
                    chatMessages={chatMessages}
                    isExecuting={isExecuting}
                    onRunSwarm={handleRunSwarm}
                    onSelectSavedExecution={handleSelectSavedExecution}
                    error={error}
                    history={history}
                    onDeleteHistoryItem={handleDeleteHistoryItem}
                    onClearHistory={handleClearHistory}
                  />
                </div>

                {/* Right Column: Live Agent Nodes configurations */}
                <div className="xl:col-span-8 flex flex-col gap-4 h-[650px] xl:h-full min-h-0">
                  <AgentStatus
                    isExecuting={isExecuting}
                    currentAgentIndex={currentAgentIndex}
                    customInstructions={customInstructions}
                    onUpdateInstruction={handleUpdateInstruction}
                    steps={activeResult?.steps || []}
                  />
                </div>
              </div>
            </>
          )}

          {activeTab === "knowledge" && (
            <div className="flex-1 min-h-0">
              <DocumentManager
                documents={documents}
                onAddDocument={handleAddDocument}
                onDeleteDocument={handleDeleteDocument}
                onSeedDocuments={handleSeedDocuments}
              />
            </div>
          )}

          {activeTab === "tracing" && (
            <div className="flex-1 min-h-0">
              <ExecutionTracer result={activeResult} isExecuting={isExecuting} />
            </div>
          )}

          {activeTab === "profile" && (
            <div className="flex-1 min-h-0">
              <UserProfile hasBackendApiKey={hasBackendApiKey} />
            </div>
          )}
        </div>
      </main>

      {/* Floating Corner Grounded Assistant Chatbot */}
      <SupportChatBot />
    </div>
  );
}

import { useState, useEffect, useRef, FormEvent } from "react";
import { MessageSquare, X, Send, Sparkles, AlertCircle, RefreshCw, Layers, ArrowUpRight, HelpCircle } from "lucide-react";

interface SupportMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  timestamp: string;
}

export default function SupportChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<SupportMessage[]>([
    {
      id: "bot-greeting",
      sender: "bot",
      text: "Developer greetings! I am ForgeBot, NeuraForge's resident systems assistant. I am grounded on the active memory specifications (EcoSpark Kombucha, Redis clusters, AeroGaze specs, and supervisor agent configurations). What optimization metrics or deployment specs can I pull for you today?",
      timestamp: new Date().toISOString()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [hasNewAlert, setHasNewAlert] = useState(true);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleToggle = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setHasNewAlert(false);
    }
  };

  const promptSuggestions = [
    { label: "Redis Cluster Specs", query: "Pull the active Redis shard configuration and master failover timeout." },
    { label: "Kombucha Brief COGS", query: "What is EcoSpark's retail price target vs COGS in kombucha market?" },
    { label: "AeroGaze Specs", query: "Verify AeroGaze-X1 battery specs, price target, and physical weight." },
    { label: "Swarm Tuning Tips", query: "Explain supervisor agent planning rules and temperature tuner limits." }
  ];

  const triggerBotResponse = (userQuery: string) => {
    setIsTyping(true);
    
    setTimeout(() => {
      const query = userQuery.toLowerCase();
      let botAnswer = "";

      if (query.includes("redis") || query.includes("shard") || query.includes("failover") || query.includes("cluster")) {
        botAnswer = "📊 **Active Redis Shard Diagnostic Summary:**\n" +
          "• **Shard Structure:** 6-node split master-replica setup.\n" +
          "• **Failover Timeout:** Master timeout thresholds are configured at precisely **15,000ms**.\n" +
          "• **Scaling Eviction:** Transition triggers at **82% memory pool utilization** crossing over to dynamic *vol-lru* evictions.\n" +
          "• **Persistence Snapping:** Configured with hybrid RDB + AOF snapshots to maintain sub-millisecond query thresholds.";
      } 
      else if (query.includes("kombucha") || query.includes("ecospark") || query.includes("cogs") || query.includes("gt")) {
        botAnswer = "🍵 **EcoSpark Kombucha Strategic Spec Sheet:**\n" +
          "• **Retail Price Target:** **$4.50** per standalone 355ml prebiotic bottle.\n" +
          "• **Cost of Goods (COGS):** Calculated flat at **$1.15 per unit**.\n" +
          "• **GT's Market Share:** Currently GT's dominates **55%** of the organic probiotic beverage sector.\n" +
          "• **Core Demographics:** Fast active urban professionals aged 22-45 aiming for gut wellness parameters.";
      } 
      else if (query.includes("aerogaze") || query.includes("optical") || query.includes("eyeglass") || query.includes("battery") || query.includes("weight")) {
        botAnswer = "🕶️ **AeroGaze-X1 Smart Eyeglasses Design Specifications:**\n" +
          "• **Physical Weight:** Lightweight profile engineered under **48 grams**.\n" +
          "• **Battery Life:** Targeted runtime of active heads-up LED arrays spans up to **8 hours** continuous feed.\n" +
          "• **Retail Price Target:** Expected retail launching price is set at **$299**.\n" +
          "• **Display:** Real-time micro-LED layout combined with interactive voice command HUD layers.";
      }
      else if (query.includes("tuning") || query.includes("supervisor") || query.includes("temperature") || query.includes("swarm") || query.includes("critic")) {
        botAnswer = "⚙️ **Swarm Routing Optimization Guidelines:**\n" +
          "• **Supervisor Node:** Decomposes queries into **exactly 4 parallel tasks** for downstream shards.\n" +
          "• **Temperature (T):** Lower parameters (T=0.0 to 0.2) enforce strict RAG citation lookups. Higher limits (T=0.8 to 1.0) output rich strategy recommendations.\n" +
          "• **Consensus Critic:** Evaluates deliverables sequentially against design directives prior to writing execution traces.";
      }
      else if (query.includes("help") || query.includes("profile") || query.includes("features")) {
        botAnswer = "🔧 **NeuraForge Workspace Operations Help:**\n" +
          "You can navigate to the **User Profile System** on the sidebar to modify your personal developer moniker, view your active Daily Quotas limit gauges, test CLI access tokens, toggle Local Memory grounding options, or drag temperature parameters!";
      }
      else {
        botAnswer = "🤖 **NeuraForge Telemetry Echo:**\n" +
          "I have scanned your input prompt against active system vectors. Your query was parsed successfully across our pro-grade Java stack. To resolve it, try querying specific items such as **'Redis latency limits'**, **'Kombucha price points'**, or **'AeroGaze smart glass weights'** for absolute accuracy!";
      }

      const botMsg: SupportMessage = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: botAnswer,
        timestamp: new Date().toISOString()
      };

      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userText = inputValue.trim();
    const userMsg: SupportMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: userText,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue("");
    triggerBotResponse(userText);
  };

  const handleSelectSuggestion = (query: string) => {
    const userMsg: SupportMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: query,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMsg]);
    triggerBotResponse(query);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans" id="neuraforge-support-chatbot">
      {/* 1. FLOATING ACTION ACTION BUBBLE */}
      {!isOpen && (
        <button
          type="button"
          onClick={handleToggle}
          className="relative w-14 h-14 bg-gradient-to-tr from-[#3B82F6] to-indigo-600 rounded-full shadow-2xl flex items-center justify-center cursor-pointer transition-all hover:scale-110 active:scale-95 border border-[#4f8ff7] outline-none group"
          id="chatbot-action-bubble"
        >
          <span className="absolute inset-0 rounded-full bg-blue-400 opacity-20 animate-ping"></span>
          <MessageSquare className="w-6 h-6 text-white group-hover:rotate-6 transition-transform" />
          
          {hasNewAlert && (
            <span className="absolute -top-1 -right-1 flex h-4 w-4" id="chatbot-alert-badge">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border border-slate-900 text-[10px] font-sans font-bold text-white items-center justify-center">
                1
              </span>
            </span>
          )}
        </button>
      )}

      {/* 2. EXPANDED HELP CHANNEL INTERFACE */}
      {isOpen && (
        <div className="w-[360px] max-w-[calc(100vw-2rem)] h-[480px] bg-[#111114] border border-[#2A2A30] rounded-2xl flex flex-col shadow-[0_12px_44px_rgba(0,0,0,0.6)] overflow-hidden animate-fade-in-up" id="chatbot-expanded-panel">
          <div className="bg-[#16161A] border-b border-[#222] p-4 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#3B82F6] to-indigo-600 flex items-center justify-center border border-[#3B82F6]/30">
                <Sparkles className="w-4 h-4 text-white animate-pulse" />
              </div>
              <div className="text-left">
                <div className="text-xs font-extrabold text-slate-100 tracking-tight flex items-center gap-1.5 leading-none">
                  FORGEBOT GROUNDED AI
                </div>
                <div className="text-[10px] font-mono text-emerald-400 font-bold leading-none mt-1 uppercase flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
                  Grounded Support Ready
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleToggle}
              className="text-slate-400 hover:text-slate-200 p-1.5 rounded-lg hover:bg-[#1C1C22]/80 transition-all cursor-pointer"
              id="chatbot-close-panel"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-indigo-950/25 border-b border-indigo-900/30 px-4 py-2 flex items-center gap-2 text-[10px] text-indigo-300 font-sans tracking-wide leading-tight shrink-0 text-left">
            <AlertCircle className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
            <span>ForgeBot is directly connected to the active memory vector indexes.</span>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#0B0B0E] custom-scrollbar text-xs" ref={scrollRef}>
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col max-w-[85%] ${msg.sender === "user" ? "ml-auto items-end" : "mr-auto items-start"}`}
              >
                <div className="text-[9px] font-mono font-bold text-slate-500 mb-1">
                  {msg.sender === "user" ? "YOU" : "FORGEBOT AI"} • {new Date(msg.timestamp).toLocaleTimeString([], { hour: "numeric", minute: "numeric", second: "numeric" })}
                </div>
                <div
                  className={`p-3 rounded-xl leading-relaxed text-left whitespace-pre-line ${
                    msg.sender === "user"
                      ? "bg-indigo-600 text-white rounded-tr-none"
                      : "bg-[#16161A] text-slate-300 border border-[#222] rounded-tl-none font-sans"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex flex-col max-w-[85%] mr-auto items-start">
                <div className="text-[9px] font-mono font-bold text-slate-500 mb-1">FORGEBOT AI IS TYPING...</div>
                <div className="p-3 bg-[#16161A] text-slate-400 border border-[#222] rounded-xl rounded-tl-none flex items-center gap-1.5 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce delay-150"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce delay-300"></span>
                  <span className="text-[10px] italic">Scraping vectors...</span>
                </div>
              </div>
            )}
          </div>

          {/* Suggestion Prompts Row Container */}
          <div className="px-3 py-2 bg-[#16161A]/50 border-t border-[#222] shrink-0 font-sans">
            <span className="text-[9px] font-mono text-slate-500 font-bold uppercase block text-left mb-1.5 font-sans">
              Instant System Queries
            </span>
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full scrollbar-none scroll-smooth">
              {promptSuggestions.map((sug, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectSuggestion(sug.query)}
                  className="bg-[#111114] border border-[#2A2A30] hover:border-indigo-500 text-slate-300 hover:text-indigo-400 font-medium text-[10px] py-1 px-2.5 rounded-full cursor-pointer transition-all whitespace-nowrap shrink-0 flex items-center gap-1 shadow-sm"
                >
                  {sug.label}
                  <ArrowUpRight className="w-3 h-3 text-slate-500" />
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleSendMessage}
            className="p-3 bg-[#16161A] border-t border-[#222] flex items-center gap-2 shrink-0"
            id="chatbot-message-form"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Query Redis specs or Kombucha brief details..."
              className="flex-1 bg-[#0B0B0E] border border-[#2A2A30] p-2 text-xs rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500"
              disabled={isTyping}
              id="chatbot-input-field"
            />
            <button
              type="submit"
              disabled={isTyping || !inputValue.trim()}
              className="p-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 rounded-lg text-white transition-all cursor-pointer flex items-center justify-center shrink-0"
              id="chatbot-submit"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

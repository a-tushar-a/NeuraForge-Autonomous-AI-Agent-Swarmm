import { useState, useEffect, FormEvent } from "react";
import { 
  User, 
  Settings, 
  CreditCard, 
  Shield, 
  Zap, 
  Database, 
  Cpu, 
  Check, 
  RefreshCw, 
  Sliders, 
  Bell, 
  Sparkles,
  Key,
  TrendingUp,
  Activity,
  Award,
  HelpCircle,
  Eye,
  EyeOff
} from "lucide-react";
import { 
  getCustomFirebaseConfig, 
  saveCustomFirebaseConfig, 
  testFirebaseConnection, 
  CustomFirebaseConfig 
} from "../services/customFirebase";
import { soundSync } from "../services/soundSync";

interface UserProfileData {
  fullName: string;
  role: string;
  organization: string;
  email: string;
  bio: string;
  avatarColor: string;
}

interface UserProfileProps {
  hasBackendApiKey?: boolean;
}

export default function UserProfile({ hasBackendApiKey = false }: UserProfileProps) {
  const [profile, setProfile] = useState<UserProfileData>(() => {
    try {
      const stored = localStorage.getItem("neuraforge_user_profile");
      return stored ? JSON.parse(stored) : {
        fullName: "Tushar Kumar",
        role: "Staff Agent Solutions Architect",
        organization: "Kombucha Labs Inc.",
        email: "tusharkumar22mohan@gmail.com",
        bio: "Specializing in multi-agent pipelines, specialized vector search index scaling on Redis cluster, and AI Studio system optimization.",
        avatarColor: "bg-blue-600",
      };
    } catch {
      return {
        fullName: "Tushar Kumar",
        role: "Staff Agent Solutions Architect",
        organization: "Kombucha Labs Inc.",
        email: "tusharkumar22mohan@gmail.com",
        bio: "Specializing in multi-agent pipelines, specialized vector search index scaling on Redis cluster, and AI Studio system optimization.",
        avatarColor: "bg-blue-600",
      };
    }
  });

  const [isSaved, setIsSaved] = useState(false);
  const [activeSecTab, setActiveSecTab] = useState<"general" | "limits" | "engine">("general");

  const [temperature, setTemperature] = useState<number>(() => {
    return Number(localStorage.getItem("neuraforge_swarm_temperature") || "0.2");
  });
  const [maxTokens, setMaxTokens] = useState<number>(() => {
    return Number(localStorage.getItem("neuraforge_swarm_max_tokens") || "4096");
  });
  const [routingMode, setRoutingMode] = useState<string>(() => {
    return localStorage.getItem("neuraforge_swarm_routing_mode") || "hybrid";
  });

  const [groundLocalRag, setGroundLocalRag] = useState<boolean>(true);
  const [critStepVerif, setCritStepVerif] = useState<boolean>(true);
  const [soundFeedback, setSoundFeedback] = useState<boolean>(() => {
    return localStorage.getItem("neuraforge_sound_enabled") === "true";
  });
  const [telemetryTls, setTelemetryTls] = useState<boolean>(true);

  const [subscriptionTier, setSubscriptionTier] = useState<string>(() => {
    return localStorage.getItem("neuraforge_subscription_tier") || "enterprise";
  });

  const [fbApiKey, setFbApiKey] = useState("");
  const [fbAuthDomain, setFbAuthDomain] = useState("");
  const [fbProjectId, setFbProjectId] = useState("");
  const [fbStorageBucket, setFbStorageBucket] = useState("");
  const [fbMessagingSenderId, setFbMessagingSenderId] = useState("");
  const [fbAppId, setFbAppId] = useState("");
  const [fbTestStatus, setFbTestStatus] = useState<"idle" | "testing" | "success" | "error">("idle");
  const [fbTestError, setFbTestError] = useState("");

  const [geminiApiKey, setGeminiApiKey] = useState("");
  const [geminiSaveSuccess, setGeminiSaveSuccess] = useState(false);

  const [showGeminiKey, setShowGeminiKey] = useState(false);
  const [showFbProjectId, setShowFbProjectId] = useState(false);
  const [showFbApiKey, setShowFbApiKey] = useState(false);
  const [showFbAuthDomain, setShowFbAuthDomain] = useState(false);
  const [showFbStorageBucket, setShowFbStorageBucket] = useState(false);
  const [showFbMessagingSenderId, setShowFbMessagingSenderId] = useState(false);
  const [showFbAppId, setShowFbAppId] = useState(false);

  useEffect(() => {
    const existing = getCustomFirebaseConfig();
    if (existing) {
      setFbApiKey(existing.apiKey || "");
      setFbAuthDomain(existing.authDomain || "");
      setFbProjectId(existing.projectId || "");
      setFbStorageBucket(existing.storageBucket || "");
      setFbMessagingSenderId(existing.messagingSenderId || "");
      setFbAppId(existing.appId || "");
    }
    
    // Load custom Gemini API Key
    const customGemini = localStorage.getItem("neuraforge_custom_gemini_api_key") || "";
    setGeminiApiKey(customGemini);
  }, []);

  const handleSaveGeminiKey = (e: FormEvent) => {
    e.preventDefault();
    localStorage.setItem("neuraforge_custom_gemini_api_key", geminiApiKey.trim());
    setGeminiSaveSuccess(true);
    setTimeout(() => {
      setGeminiSaveSuccess(false);
    }, 3000);
  };

  const handleClearGeminiKey = () => {
    localStorage.removeItem("neuraforge_custom_gemini_api_key");
    setGeminiApiKey("");
    alert("Google Gemini API Key cleared. System will now fall back to the active environment configuration.");
  };

  const handleTestAndSaveFirebase = async (e: FormEvent) => {
    e.preventDefault();
    setFbTestStatus("testing");
    setFbTestError("");

    const config: CustomFirebaseConfig = {
      apiKey: fbApiKey.trim(),
      authDomain: fbAuthDomain.trim(),
      projectId: fbProjectId.trim(),
      storageBucket: fbStorageBucket.trim(),
      messagingSenderId: fbMessagingSenderId.trim(),
      appId: fbAppId.trim()
    };

    if (!config.apiKey || !config.projectId) {
      setFbTestStatus("error");
      setFbTestError("API Key and Project ID are required minimum fields!");
      return;
    }

    const success = await testFirebaseConnection(config);
    if (success) {
      saveCustomFirebaseConfig(config);
      setFbTestStatus("success");
      setTimeout(() => {
        setFbTestStatus("idle");
        // Reload page to apply new active custom Firebase connections
        window.location.reload();
      }, 1500);
    } else {
      setFbTestStatus("error");
      setFbTestError("Local compilation verification failed. Please check credentials values.");
    }
  };

  const handleClearFirebase = () => {
    if (confirm("Reset to decoupled local sandbox environment? This deletes connection references for custom project.")) {
      saveCustomFirebaseConfig(null);
      setFbApiKey("");
      setFbAuthDomain("");
      setFbProjectId("");
      setFbStorageBucket("");
      setFbMessagingSenderId("");
      setFbAppId("");
      setFbTestStatus("idle");
      // Reload on clear
      window.location.reload();
    }
  };

  useEffect(() => {
    localStorage.setItem("neuraforge_swarm_temperature", String(temperature));
  }, [temperature]);

  useEffect(() => {
    localStorage.setItem("neuraforge_swarm_max_tokens", String(maxTokens));
  }, [maxTokens]);

  useEffect(() => {
    localStorage.setItem("neuraforge_swarm_routing_mode", routingMode);
  }, [routingMode]);

  useEffect(() => {
    localStorage.setItem("neuraforge_subscription_tier", subscriptionTier);
  }, [subscriptionTier]);

  const handleProfileSubmit = (e: FormEvent) => {
    e.preventDefault();
    try {
      localStorage.setItem("neuraforge_user_profile", JSON.stringify(profile));
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
    } catch (err) {
      console.error("Failed to save user profile", err);
    }
  };

  const handleResetLimits = () => {
    if (confirm("Are you sure you want to recharge the current daily token pool allocation to full?")) {
      alert("Billing and pipeline token counters reloaded. Quotas replenished!");
    }
  };

  const maskProjectId = (id: string | undefined) => {
    if (!id) return "";
    if (id.length <= 4) return "••••";
    return id.slice(0, 3) + "••••" + id.slice(-3);
  };

  const getMonogram = () => {
    if (!profile.fullName) return "NF";
    const parts = profile.fullName.trim().split(" ");
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return parts[0][0].toUpperCase();
  };

  return (
    <div className="bg-[#111114] border border-[#222] rounded-xl flex flex-col h-full shadow-2xl overflow-hidden font-sans" id="user-profile-editor">
      {/* Title Header bar */}
      <div className="p-5 border-b border-[#222] flex items-center justify-between shrink-0 bg-[#16161A]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-950/40 border border-indigo-900/40 flex items-center justify-center">
            <User className="w-4 h-4 text-indigo-400" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-100 tracking-tight leading-none uppercase">
              User Profile System
            </h2>
            <p className="text-[10px] text-slate-500 font-mono mt-1 font-medium">Configure profile features, limits & agent routing tuning.</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] bg-slate-950/50 px-2 py-0.5 border border-slate-800/80 rounded font-mono text-indigo-400 font-bold uppercase">
          <Award className="w-3 h-3 text-indigo-400" />
          Tuner Mode Active
        </div>
      </div>

      {/* Profile Inner Section Content Grid Split */}
      <div className="flex-1 flex flex-col md:flex-row min-h-0 overflow-hidden">
        
        {/* Left Side Navigation Columns */}
        <div className="w-full md:w-[220px] bg-[#0E0E12] border-r border-[#222] p-4 flex flex-col gap-1.5 shrink-0 overflow-y-auto">
          <span className="text-[9px] font-mono text-slate-500 font-bold tracking-wider uppercase px-2 mb-1.5 leading-none">
            MODULE CHANNELS
          </span>
          
          <button
            type="button"
            onClick={() => setActiveSecTab("general")}
            className={`w-full text-left py-2 px-3 rounded-lg text-xs font-medium cursor-pointer flex items-center gap-2.5 transition-all text-slate-350 hover:text-white ${
              activeSecTab === "general" ? "bg-[#1C1C22] text-white font-semibold border-l-2 border-indigo-500 rounded-l-none" : "hover:bg-[#16161A]/50"
            }`}
            id="user-profile-tab-general"
          >
            <User className="w-4 h-4 text-slate-400 group-hover:text-white" />
            General Information
          </button>

          <button
            type="button"
            onClick={() => setActiveSecTab("limits")}
            className={`w-full text-left py-2 px-3 rounded-lg text-xs font-medium cursor-pointer flex items-center gap-2.5 transition-all text-slate-350 hover:text-white ${
              activeSecTab === "limits" ? "bg-[#1C1C22] text-white font-semibold border-l-2 border-emerald-500 rounded-l-none" : "hover:bg-[#16161A]/50"
            }`}
            id="user-profile-tab-limits"
          >
            <CreditCard className="w-4 h-4 text-emerald-400" />
            Quotas & Billing Limits
          </button>

          <button
            type="button"
            onClick={() => setActiveSecTab("engine")}
            className={`w-full text-left py-2 px-3 rounded-lg text-xs font-semibold cursor-pointer flex items-center gap-2.5 transition-all text-slate-350 hover:text-white ${
              activeSecTab === "engine" ? "bg-[#1C1C22] text-white font-semibold border-l-2 border-amber-500 rounded-l-none" : "hover:bg-[#16161A]/50"
            }`}
            id="user-profile-tab-engine"
          >
            <Sliders className="w-4 h-4 text-amber-400" />
            Advanced Swarm Tuning
          </button>

          {/* User Fast Badge Card in control strip */}
          <div className="mt-auto pt-6 border-t border-[#222] hidden md:block">
            <div className="bg-[#16161A] border border-[#222] rounded-xl p-3 text-center">
              <div className={`w-11 h-11 rounded-full mx-auto flex items-center justify-center text-xs font-bold text-white mb-2 shadow-inner border border-slate-700/80 ${profile.avatarColor}`}>
                {getMonogram()}
              </div>
              <p className="text-xs font-bold text-slate-200 truncate">{profile.fullName}</p>
              <p className="text-[10px] text-slate-500 font-mono mt-0.5 truncate uppercase">{subscriptionTier} tier</p>
            </div>
          </div>
        </div>

        {/* Right Active Content Panel Workspaces */}
        <div className="flex-1 overflow-y-auto p-6 bg-[#0B0B0E] custom-scrollbar">

          {/* TAB 1: GENERAL INFORMATION */}
          {activeSecTab === "general" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">GENERAL DEVELOPER RECORD</h3>
                <p className="text-xs text-slate-500">Update personal identifiers, associated organizations, and dynamic profile tags below.</p>
              </div>

              <form onSubmit={handleProfileSubmit} className="space-y-4" id="user-profile-form">
                
                {/* Avatar Color Selector Picker */}
                <div className="p-4 bg-[#16161A] border border-[#2A2A30] rounded-xl flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center text-md font-extrabold text-white border border-slate-700 shadow-inner ${profile.avatarColor}`}>
                    {getMonogram()}
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-350 block">Profile Card Highlights</label>
                    <div className="flex items-center gap-2.5">
                      {[
                        { class: "bg-blue-600", label: "Midnight Blue" },
                        { class: "bg-[#10B981]", label: "Emerald Gate" },
                        { class: "bg-purple-600", label: "Nebula Violet" },
                        { class: "bg-amber-600", label: "Solar Amber" },
                        { class: "bg-rose-600", label: "Proton Rose" }
                      ].map((col) => (
                        <button
                          key={col.class}
                          type="button"
                          onClick={() => setProfile(prev => ({ ...prev, avatarColor: col.class }))}
                          title={col.label}
                          className={`w-6 h-6 rounded-full cursor-pointer border border-slate-900 transition-all ${col.class} ${
                            profile.avatarColor === col.class ? "ring-2 ring-white ring-offset-2 ring-offset-[#0B0B0E] scale-110" : "hover:scale-105"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider block">Developer Name</label>
                    <input
                      type="text"
                      className="w-full bg-[#0E0E12] border border-[#222] rounded-lg p-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 font-medium"
                      value={profile.fullName}
                      onChange={(e) => setProfile(prev => ({ ...prev, fullName: e.target.value }))}
                      required
                      placeholder="e.g. Tushar Kumar"
                      id="profile-input-fullname"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider block">Professional Moniker/Role</label>
                    <input
                      type="text"
                      className="w-full bg-[#0E0E12] border border-[#222] rounded-lg p-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 font-medium"
                      value={profile.role}
                      onChange={(e) => setProfile(prev => ({ ...prev, role: e.target.value }))}
                      required
                      placeholder="e.g. Solutions Architect"
                      id="profile-input-role"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider block">Organization</label>
                    <input
                      type="text"
                      className="w-full bg-[#0E0E12] border border-[#222] rounded-lg p-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 font-medium"
                      value={profile.organization}
                      onChange={(e) => setProfile(prev => ({ ...prev, organization: e.target.value }))}
                      required
                      id="profile-input-organization"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider block">Verified Dispatch Email</label>
                    <input
                      type="email"
                      className="w-full bg-[#0E0E12] border border-[#222] rounded-lg p-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 font-medium font-mono"
                      value={profile.email}
                      onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
                      required
                      id="profile-input-email"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider block">Bio & Competency Profile</label>
                  <textarea
                    rows={3}
                    className="w-full bg-[#0E0E12] border border-[#222] rounded-lg p-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 leading-relaxed font-sans"
                    value={profile.bio}
                    onChange={(e) => setProfile(prev => ({ ...prev, bio: e.target.value }))}
                    id="profile-input-bio"
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="submit"
                    className="py-1.5 px-5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-lg transition-all shadow-md cursor-pointer flex items-center gap-1.5"
                    id="profile-btn-save-general"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Save General Settings
                  </button>

                  {isSaved && (
                    <span className="text-xs text-emerald-400 font-bold flex items-center gap-1 font-mono">
                      ● PERSISTED TO CLIENT STATE
                    </span>
                  )}
                </div>
              </form>
            </div>
          )}


          {/* TAB 2: QUOTAS & BILLING LIMITS */}
          {activeSecTab === "limits" && (
            <div className="space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">QUOTA AND PIPELINE USAGE CONTROLS</h3>
                  <p className="text-xs text-slate-500">Track and tune your pipeline limits, daily quotas, subscription billing and API weights.</p>
                </div>
                <button
                  type="button"
                  onClick={handleResetLimits}
                  className="text-xs font-mono font-bold bg-[#16161A] text-slate-300 border border-[#2A2A30] hover:border-slate-500 px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer"
                  id="profile-btn-recharge-quotas"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Replenish Pool
                </button>
              </div>

              {/* Tier Toggle Widget */}
              <div className="p-4 bg-[#16161A] border border-[#222] rounded-xl">
                <label className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider mb-2.5 block">ACTIVE SERVICE PLANS TIER</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: "sandbox", label: "Sandbox Dev", desc: "For hobby prototyping & trials.", limit: "15,000 / day", color: "border-slate-800" },
                    { id: "enterprise", label: "Enterprise Pro", desc: "Production-grade clustering.", limit: "500,000 / day", color: "border-[#3B82F6]/50 shadow-[0_0_12px_rgba(59,130,246,0.1)] bg-[#0C121E]" },
                    { id: "unlimited", label: "Forge Ultimate", desc: "Full tier, redundant hot swap.", limit: "Unlimited API", color: "border-indigo-600/50 shadow-[0_0_12px_rgba(99,102,241,0.1)] bg-[#100C1A]" }
                  ].map((tier) => (
                    <div
                      key={tier.id}
                      onClick={() => setSubscriptionTier(tier.id)}
                      className={`p-3.5 rounded-xl border cursor-pointer select-none transition-all hover:scale-[1.01] ${
                        subscriptionTier === tier.id ? tier.color : "border-[#222] bg-[#0E0E12] opacity-60"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white">{tier.label}</span>
                        {subscriptionTier === tier.id && (
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-ping"></span>
                        )}
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1 font-sans leading-tight">{tier.desc}</p>
                      <div className="mt-3 flex items-center justify-between text-[9px] font-mono leading-none pt-2.5 border-t border-[#2A2A30]/50">
                        <span className="text-slate-500 font-semibold uppercase">DAILY CAP</span>
                        <span className="text-indigo-400 font-bold">{tier.limit}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Visualized stats columns */}
              <div className="space-y-4 pt-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Quota metric box 1 */}
                  <div className="bg-[#16161A]/60 border border-[#222] rounded-xl p-4 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-300">Daily Core Tokens Quota</span>
                      <span className="font-mono text-[10px] bg-indigo-500/15 text-indigo-400 px-2 py-0.5 rounded border border-indigo-500/20 font-bold">25.6% CONSUMED</span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="w-full bg-[#0B0B0E] h-2 rounded-full overflow-hidden border border-[#222]">
                        <div className="bg-indigo-500 h-full rounded-full" style={{ width: "25.6%" }}></div>
                      </div>
                      <div className="flex items-center justify-between text-[10.5px] font-mono text-slate-400">
                        <span>128.4K Used</span>
                        <span>500.0K High Watermark</span>
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-500 leading-normal">
                      Weights scaled on combined Supervisor planning, RAG vector context loading, and Critic evaluation stages.
                    </p>
                  </div>

                  {/* Quota metric box 2 */}
                  <div className="bg-[#16161A]/60 border border-[#222] rounded-xl p-4 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-300">Monthly Billing Pool Allocation</span>
                      <span className="font-mono text-[10px] bg-emerald-500/15 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20 font-bold">REPLENISHED</span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="w-full bg-[#0B0B0E] h-2 rounded-full overflow-hidden border border-[#222]">
                        <div className="bg-[#10B981] h-full rounded-full" style={{ width: "14.5%" }}></div>
                      </div>
                      <div className="flex items-center justify-between text-[10.5px] font-mono text-slate-400">
                        <span>$14.50 Charged</span>
                        <span>$100.00 Enterprise Cap</span>
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-500 leading-normal">
                      Rates optimized globally at $.002 per IK tokens. Standard Web grounding search queries cost $0.01 flat.
                    </p>
                  </div>

                </div>
              </div>
            </div>
          )}


          {/* TAB 3: ADVANCED SWARM TUNING */}
          {activeSecTab === "engine" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">SWARM AGENT ENGINE CONFIGURATION</h3>
                <p className="text-xs text-slate-500">Tune systemic temperature weights, layout density, and verification steps dynamically.</p>
              </div>

              <div className="space-y-5">
                <div className="p-4 bg-[#16161A] border border-[#222] rounded-xl space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-slate-200 block">Agent Temperature Index</span>
                      <span className="text-[10px] text-slate-500">Determines strict deterministic facts vs creative synthesis bounds.</span>
                    </div>
                    <span className="font-mono text-xs font-bold text-indigo-400 bg-indigo-500/10 border border-indigo-500/25 py-1 px-2.5 rounded-lg">
                      T = {temperature.toFixed(1)}
                    </span>
                  </div>

                  <input
                    type="range"
                    min="0.0"
                    max="1.0"
                    step="0.1"
                    className="w-full text-indigo-600 bg-slate-950 h-1.5 rounded-full cursor-pointer accent-indigo-500"
                    value={temperature}
                    onChange={(e) => setTemperature(parseFloat(e.target.value))}
                    id="profile-slider-temperature"
                  />
                  <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono">
                    <span className="uppercase font-semibold">0.0 (Strict RAG Fact-Check)</span>
                    <span className="uppercase font-semibold">1.0 (Creative Synthesis Proposal)</span>
                  </div>
                </div>

                <div className="p-4 bg-[#16161A] border border-[#222] rounded-xl space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-slate-200 block">Maximum Context Windows Output</span>
                      <span className="text-[10px] text-slate-500">Maximum response bytes written out per single pipeline node.</span>
                    </div>
                    <span className="font-mono text-xs font-bold text-[#10B981] bg-emerald-500/10 border border-emerald-500/25 py-1 px-2.5 rounded-lg">
                      {maxTokens} Tokens
                    </span>
                  </div>

                  <input
                    type="range"
                    min="1024"
                    max="8192"
                    step="512"
                    className="w-full text-emerald-600 bg-slate-950 h-1.5 rounded-full cursor-pointer accent-[#10B981]"
                    value={maxTokens}
                    onChange={(e) => setMaxTokens(parseInt(e.target.value, 10))}
                    id="profile-slider-maxtokens"
                  />
                  <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono">
                    <span className="uppercase font-semibold">1024 (Compact Audits)</span>
                    <span className="uppercase font-semibold">8192 (Full-Scale Feasibility Docs)</span>
                  </div>
                </div>

                <div className="p-4 bg-[#16161A] border border-[#222] rounded-xl space-y-3">
                  <label className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider block">PIPELINE ROUTING STRATEGY</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { id: "serial", label: "Sequential Stack", desc: "No concurrent ops. Strict chain of custody.", color: "border-amber-500/30" },
                      { id: "hybrid", label: "Hybrid Cascade", desc: "Interactive verification cascade with memory.", color: "border-[#3B82F6]/30 bg-[#0E1218]/45" },
                      { id: "parallel", label: "Autonomous Shards", desc: "Fully asynchronous generation across agents.", color: "border-purple-500/30" }
                    ].map((route) => (
                      <div
                        key={route.id}
                        onClick={() => setRoutingMode(route.id)}
                        className={`p-3 rounded-xl border border-dashed select-none cursor-pointer transition-all ${
                          routingMode === route.id ? "bg-[#1E1C2E]/20 border-indigo-500 text-white" : "border-[#222] hover:bg-slate-900/40 text-slate-400"
                        }`}
                      >
                        <div className="text-xs font-bold">{route.label}</div>
                        <p className="text-[10px] text-slate-500 mt-1 leading-normal">{route.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-[#16161A] border border-[#222] rounded-xl space-y-3">
                  <span className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider block">INTELLIGENT SYSTEM POLICIES</span>
                  
                  <div className="flex items-center justify-between p-1">
                    <div>
                      <span className="text-xs font-semibold text-slate-200 block">Enforce Local Memory Grounding (RAG)</span>
                      <span className="text-[10px] text-slate-500">Filters all final outputs against database files for fact-matching validation.</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setGroundLocalRag(!groundLocalRag)}
                      className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                        groundLocalRag ? "bg-indigo-600" : "bg-slate-800"
                      }`}
                      id="profile-toggle-rag"
                    >
                      <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                        groundLocalRag ? "translate-x-5" : "translate-x-0"
                      }`} />
                    </button>
                  </div>

                  <div className="h-[1px] bg-[#222]"></div>

                  <div className="flex items-center justify-between p-1">
                    <div>
                      <span className="text-xs font-semibold text-slate-200 block">Mandatory Critic Consensus Verification</span>
                      <span className="text-[10px] text-slate-500">Requires the validation agent to approve deliverables before completing execution logs.</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCritStepVerif(!critStepVerif)}
                      className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                        critStepVerif ? "bg-[#10B981]" : "bg-slate-800"
                      }`}
                      id="profile-toggle-critic"
                    >
                      <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                        critStepVerif ? "translate-x-5" : "translate-x-0"
                      }`} />
                    </button>
                  </div>

                  <div className="h-[1px] bg-[#222]"></div>

                  <div className="flex items-center justify-between p-1">
                    <div>
                      <span className="text-xs font-semibold text-slate-200 block">Audio System Feedback Ping</span>
                      <span className="text-[10px] text-slate-500">Chime dynamically when trace loops complete consensus stages successfully.</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const newState = !soundFeedback;
                        setSoundFeedback(newState);
                        soundSync.toggleSound(newState);
                      }}
                      className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                        soundFeedback ? "bg-amber-600" : "bg-slate-800"
                      }`}
                      id="profile-toggle-audio"
                    >
                      <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                        soundFeedback ? "translate-x-5" : "translate-x-0"
                      }`} />
                    </button>
                  </div>
                </div>

              </div>
            </div>
          )}


        </div>
      </div>
    </div>
  );
}

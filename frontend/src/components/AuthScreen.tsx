import { useState, FormEvent } from "react";
import { 
  Sparkles, 
  Mail, 
  Lock, 
  User, 
  ArrowRight, 
  LogIn, 
  ShieldAlert, 
  Check, 
  Database,
  HelpCircle,
  Eye,
  EyeOff,
  Copy
} from "lucide-react";
import { initializeCustomFirebase, getCustomFirebaseConfig } from "../services/customFirebase";
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup, 
  GoogleAuthProvider,
  updateProfile
} from "firebase/auth";

interface AuthScreenProps {
  onSuccess: (user: { email: string | null; displayName: string | null; uid: string }) => void;
  onSkipToDemo: () => void;
}

export default function AuthScreen({ onSuccess, onSkipToDemo }: AuthScreenProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [tipOpen, setTipOpen] = useState(true);
  const [isUnauthorizedDomain, setIsUnauthorizedDomain] = useState(false);
  const [isOperationNotAllowed, setIsOperationNotAllowed] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleEmailAuth = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setIsUnauthorizedDomain(false);
    setIsOperationNotAllowed(false);
    setLoading(true);

    try {
      if (isSignUp && !displayName.trim()) {
        throw new Error("Please enter your name to complete signup.");
      }

      const fb = initializeCustomFirebase();
      if (fb) {
        // Real authentication with custom client-side Firebase!
        if (isSignUp) {
          const userCred = await createUserWithEmailAndPassword(fb.auth, email, password);
          if (userCred.user) {
            await updateProfile(userCred.user, { displayName: displayName.trim() });
          }
          const userProfile = {
            fullName: displayName.trim(),
            role: "Developer",
            organization: "My Firebase Tenant",
            email: email,
            bio: "Authorized credentials on custom Firebase cluster Node.",
            avatarColor: "bg-emerald-600"
          };
          localStorage.setItem("neuraforge_user_profile", JSON.stringify(userProfile));
          sessionStorage.removeItem("neuraforge_logged_out");

          onSuccess({
            email: userCred.user.email,
            displayName: displayName.trim(),
            uid: userCred.user.uid
          });
        } else {
          const userCred = await signInWithEmailAndPassword(fb.auth, email, password);
          const name = userCred.user.displayName || userCred.user.email?.split("@")[0] || "Firebase Developer";
          const userProfile = {
            fullName: name,
            role: "Solutions Developer",
            organization: "My Firebase Tenant",
            email: userCred.user.email || email,
            bio: "Authenticated custom Firebase developer credential session.",
            avatarColor: "bg-indigo-600"
          };
          localStorage.setItem("neuraforge_user_profile", JSON.stringify(userProfile));
          sessionStorage.removeItem("neuraforge_logged_out");

          onSuccess({
            email: userCred.user.email,
            displayName: name,
            uid: userCred.user.uid
          });
        }
      } else {
        // Safe robust simulated credentials for decoupled local guest workspace
        await new Promise((resolve) => setTimeout(resolve, 500));

        const name = isSignUp ? displayName.trim() : (email.split("@")[0] || "Tushar Kumar");
        const userProfile = {
          fullName: name,
          role: "Staff Agent Solutions Architect",
          organization: "Kombucha Labs Inc.",
          email: email,
          bio: "Specializing in multi-agent pipelines and AI Studio system optimization.",
          avatarColor: isSignUp ? "bg-emerald-600" : "bg-blue-600"
        };

        try {
          localStorage.setItem("neuraforge_user_profile", JSON.stringify(userProfile));
          sessionStorage.removeItem("neuraforge_logged_out");
        } catch (storageErr) {
          console.error("Local storage fail", storageErr);
        }

        onSuccess({
          email: email,
          displayName: name,
          uid: "local-developer-uid"
        });
      }
    } catch (err: any) {
      console.error("Authentication Error:", err);
      let friendlyMessage = err.message;
      if (err.code === "auth/unauthorized-domain") {
        setIsUnauthorizedDomain(true);
        friendlyMessage = `This domain (${window.location.hostname}) is not authorized in your custom Firebase Console setup.`;
      } else if (err.code === "auth/invalid-credential" || err.code === "auth/wrong-password") {
        friendlyMessage = "Invalid credentials. Please verify your email/password credentials.";
      } else if (err.code === "auth/weak-password") {
        friendlyMessage = "Password is too weak. Must be at least 6 characters.";
      } else if (err.code === "auth/email-already-in-use") {
        friendlyMessage = "Email already in use. Please select Login instead.";
      }
      setError(friendlyMessage || "An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    setError("");
    setIsUnauthorizedDomain(false);
    setIsOperationNotAllowed(false);
    setLoading(true);
    try {
      const fb = initializeCustomFirebase();
      if (fb) {
        // Real Google authentication on custom project
        const provider = new GoogleAuthProvider();
        const userCred = await signInWithPopup(fb.auth, provider);
        const name = userCred.user.displayName || "Google User";
        const emailVal = userCred.user.email || "";
        const userProfile = {
          fullName: name,
          role: "Cloud Architect",
          organization: "My Firebase Tenant",
          email: emailVal,
          bio: "Authenticated with real Google credential node.",
          avatarColor: "bg-indigo-600"
        };
        localStorage.setItem("neuraforge_user_profile", JSON.stringify(userProfile));
        sessionStorage.removeItem("neuraforge_logged_out");

        onSuccess({
          email: emailVal,
          displayName: name,
          uid: userCred.user.uid
        });
      } else {
        // Simulated popup flow for decoupled mode
        await new Promise((resolve) => setTimeout(resolve, 600));

        const userProfile = {
          fullName: "Tushar Kumar",
          role: "Staff Agent Solutions Architect",
          organization: "Kombucha Labs Inc.",
          email: "tusharkumar22mohan@gmail.com",
          bio: "Specializing in multi-agent pipelines and AI Studio system optimization.",
          avatarColor: "bg-indigo-600"
        };

        try {
          localStorage.setItem("neuraforge_user_profile", JSON.stringify(userProfile));
          sessionStorage.removeItem("neuraforge_logged_out");
        } catch (storageErr) {
          console.error("Local storage error", storageErr);
        }

        onSuccess({
          email: "tusharkumar22mohan@gmail.com",
          displayName: "Tushar Kumar",
          uid: "local-developer-uid"
        });
      }
    } catch (err: any) {
      console.error("Google Authentication Error:", err);
      let friendlyMessage = err.message;
      if (err.code === "auth/popup-closed-by-user") {
        friendlyMessage = "Popup closed before authentication was finalized.";
      } else if (err.code === "auth/unauthorized-domain") {
        setIsUnauthorizedDomain(true);
        friendlyMessage = `This domain (${window.location.hostname}) is not authorized in your custom Firebase Console setup.`;
      }
      setError(friendlyMessage || "An unexpected google auth error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070709] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-950/20 via-[#0A0A0C] to-[#050507] flex flex-col items-center justify-center p-4 font-sans text-slate-300" id="auth-screen-container">
      
      {/* Super-Header Logo */}
      <div className="flex items-center gap-3 mb-8 animate-fade-in text-center" id="auth-logo-header">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-emerald-400 p-0.5 shadow-[0_0_20px_rgba(99,102,241,0.2)]">
          <div className="w-full h-full bg-[#0E0E12] rounded-lg flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-indigo-400" />
          </div>
        </div>
        <div className="text-left">
          <h1 className="text-xl font-extrabold text-white tracking-wider leading-none uppercase">
            NEURAFORGE
          </h1>
          <p className="text-[10px] text-slate-500 font-mono tracking-widest mt-1 uppercase">Autonomous Swarm Orchestration System</p>
        </div>
      </div>

      {/* Main card */}
      <div className="w-full max-w-md bg-[#111114] border border-[#222] rounded-2xl shadow-2xl p-6 relative overflow-hidden" id="auth-main-panel">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-emerald-400"></div>

        {/* Heading information */}
        <div className="mb-6 text-center" id="auth-heading-pane">
          <h2 className="text-base font-bold text-slate-100 uppercase tracking-tight">
            {isSignUp ? "Create Developer Account" : "Access Console Workspace"}
          </h2>
          <p className="text-xs text-slate-400 mt-1.5 font-sans">
            {isSignUp ? "Provision your authentication node to compile swarm traces" : "Authenticate credentials to synchronize active threads"}
          </p>
        </div>

        {/* Dynamic Alerts inside the card */}
        {error && (
          <div className="p-3.5 mb-5 bg-red-950/25 border border-red-900/35 text-red-400 rounded-xl text-xs flex flex-col gap-2.5 leading-relaxed text-left animate-fade-in" id="auth-error-banner">
            <div className="flex gap-2.5 items-start">
              <ShieldAlert className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-bold uppercase font-mono text-[10px] block text-red-300">Authentication Alert</span>
                <span>{error}</span>
              </div>
            </div>

            {isUnauthorizedDomain && (
              <div className="mt-3 pt-3 border-t border-red-900/30 space-y-3 text-slate-300" id="auth-unauthorized-guide">
                <p className="font-semibold text-slate-250 uppercase font-mono text-[9px] tracking-wider leading-none">Whitelising Instructions:</p>
                
                <div className="p-2.5 bg-[#08080A] rounded-lg flex items-center justify-between gap-2 border border-slate-800">
                  <code className="text-[10px] font-mono text-indigo-300 select-all truncate">{window.location.hostname}</code>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(window.location.hostname);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                    }}
                    className="shrink-0 px-2.5 py-1 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-400 hover:text-indigo-300 border border-indigo-500/20 rounded text-[9.5px] font-mono font-bold uppercase transition-all flex items-center gap-1 cursor-pointer"
                  >
                    {copied ? "Copied!" : "Copy Domain"}
                  </button>
                </div>

                <div className="space-y-2 text-[11px] text-slate-400 leading-normal">
                  <ol className="list-decimal list-inside space-y-1.5 pl-0.5">
                    <li>
                      Open your{" "}
                      <a
                        href={`https://console.firebase.google.com/project/${getCustomFirebaseConfig()?.projectId || "neuraforgesystemtechstack"}/authentication/settings`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-indigo-400 hover:text-indigo-300 hover:underline font-bold underline"
                      >
                        Firebase Dashboard ↗
                      </a>
                    </li>
                    <li>Go to the <span className="text-slate-200 font-semibold">Authorized domains</span> section.</li>
                    <li>Click <span className="text-indigo-300 font-semibold">Add domain</span>, paste the value above, and hit <span className="text-slate-200 font-semibold">Add</span>.</li>
                  </ol>
                  <p className="text-[10px] text-emerald-400 font-mono mt-1 font-semibold leading-normal">✓ Instantly active! Simply reload this tab after adding.</p>

                  <div className="pt-3 border-t border-red-900/40 text-center space-y-2">
                    <p className="text-[10px] text-slate-400 leading-normal">Don't have console access to this Firebase project, or want to bypass setup?</p>
                    <button
                      type="button"
                      onClick={() => {
                        localStorage.setItem("neuraforge_custom_firebase", "none");
                        window.location.reload();
                      }}
                      className="w-full py-1.5 px-3 bg-red-950/40 hover:bg-red-950/60 border border-red-900/30 hover:border-red-600/40 text-red-300 font-semibold text-[10px] uppercase font-mono rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Database className="w-3.5 h-3.5 shrink-0" />
                      Disconnect Firebase & Use Local Sandbox Mode
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Auth form */}
        <form onSubmit={handleEmailAuth} className="space-y-4" id="auth-input-form">
          {isSignUp && (
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider block">Full Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  required
                  className="w-full bg-[#08080A] border border-[#222] rounded-lg py-2.5 pl-9 pr-3 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 font-medium transition-colors"
                  placeholder="e.g. Tushar Kumar"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  id="auth-input-name"
                />
              </div>
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider block">Email Address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                <Mail className="w-4 h-4" />
              </div>
              <input
                type="email"
                required
                className="w-full bg-[#08080A] border border-[#222] rounded-lg py-2.5 pl-9 pr-3 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 font-medium transition-colors font-mono"
                placeholder="developer@neuraforge.io"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                id="auth-input-email"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider block">Password</label>
              <span className="text-[10px] text-slate-500 font-sans">Min 6 characters</span>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                required
                className="w-full bg-[#08080A] border border-[#222] rounded-lg py-2.5 pl-9 pr-10 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 font-medium transition-colors font-mono"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                id="auth-input-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500 hover:text-slate-300 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-550 disabled:opacity-50 text-white font-semibold text-xs rounded-lg transition-all shadow-md cursor-pointer flex items-center justify-center gap-2 mt-5 uppercase tracking-wider"
            id="auth-btn-submit"
          >
            {loading ? (
              <span className="h-4 w-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></span>
            ) : (
              <>
                <LogIn className="w-4 h-4" />
                {isSignUp ? "Process Server Registration" : "Log In & Sync Thread"}
              </>
            )}
          </button>
        </form>

        <div className="relative flex py-4 items-center">
          <div className="flex-grow border-t border-[#222]"></div>
          <span className="flex-shrink mx-4 text-[10px] text-slate-500 font-mono font-bold uppercase">OR PROVIDERS</span>
          <div className="flex-grow border-t border-[#222]"></div>
        </div>

        {/* Google Authentication Button */}
        <button
          type="button"
          onClick={handleGoogleAuth}
          disabled={loading}
          className="w-full py-2.5 px-4 bg-[#0A0A0C] hover:bg-[#16161A] border border-[#222] hover:border-slate-700 text-slate-200 hover:text-white font-semibold text-xs rounded-lg transition-all cursor-pointer flex items-center justify-center gap-2.5 uppercase tracking-wide select-none"
          id="auth-btn-google"
        >
          <svg className="w-4 h-4 mr-1 shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
          </svg>
          Authentic Google Node
        </button>

        {/* Toggle sign in / sign up link */}
        <div className="mt-5 text-center text-xs" id="auth-switch-layout">
          <span className="text-slate-500">
            {isSignUp ? "Already got a coordinate registered? " : "New to the orchestration system? "}
          </span>
          <button
            type="button"
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-indigo-400 hover:text-indigo-300 font-bold hover:underline cursor-pointer focus:outline-none"
            id="auth-toggle-signup"
          >
            {isSignUp ? "Sign In Standard" : "Sign Up Node"}
          </button>
        </div>

        {/* Bypass Button for Local Storage Demo */}
        <div className="mt-4 pt-4 border-t border-[#222]/50 text-center" id="auth-bypass-layout">
          <button
            type="button"
            onClick={onSkipToDemo}
            className="text-[10px] tracking-wider text-emerald-400 hover:text-emerald-350 font-mono font-bold uppercase cursor-pointer hover:underline inline-flex items-center gap-1 bg-emerald-950/20 border border-emerald-900/30 px-3 py-1.5 rounded-lg"
            id="auth-bypass-btn"
          >
            <Check className="w-3.5 h-3.5" />
            Activate Instant Local Guest Mode
          </button>
        </div>
      </div>

      {/* Helpful setup information helper drawer block */}
      {tipOpen && (
        <div className="w-full max-w-md mt-4 p-4 bg-slate-950/80 border border-slate-800 rounded-xl">
          <div className="flex items-start gap-2 text-xs text-left leading-relaxed">
            <HelpCircle className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
            <div className="space-y-1 text-slate-400">
              <span className="font-bold text-slate-200 block uppercase font-mono text-[9px] tracking-wider leading-none">LOCAL WORKSPACE ACTIVE</span>
              <p>Your workspace is running in a fully decoupled offline-first environment. All configurations, custom agents, and historical pipelines are persisted securely inside your local browser session.</p>
              <p className="text-[10px] text-slate-500">No external Firebase services are required. Click login or enter any email above to instantly access the active orchestrator.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

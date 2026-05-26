import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "motion/react";
import { Lock, LogOut, Trash2, Mail, Calendar, User, LayoutDashboard, Loader2 } from "lucide-react";
import { Submission } from "../types";

const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

type LoginData = z.infer<typeof loginSchema>;

export function Admin() {
  const [token, setToken] = useState<string | null>(localStorage.getItem("admin_token"));
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors } } = useForm<LoginData>({
    resolver: zodResolver(loginSchema)
  });

  const fetchSubmissions = async (authToken: string) => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/admin/submissions", {
        headers: {
          "Authorization": `Bearer ${authToken}`
        }
      });
      if (!res.ok) {
        if (res.status === 401) handleLogout();
        throw new Error("Failed to fetch data");
      }
      const data = await res.json();
      setSubmissions(data.submissions || []);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchSubmissions(token);
    }
  }, [token]);

  const onLogin = async (data: LoginData) => {
    setIsLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Invalid credentials");
      
      const resData = await res.json();
      localStorage.setItem("admin_token", resData.token);
      setToken(resData.token);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    setToken(null);
    setSubmissions([]);
  };

  const handleDelete = async (id: number) => {
    if (!token || !confirm("Are you sure you want to delete this submission?")) return;
    
    try {
      const res = await fetch(`/api/admin/submissions/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.ok) {
        setSubmissions(s => s.filter(sub => sub.id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (!token) {
    return (
      <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center p-4">
        <div className="absolute -inset-1 bg-gradient-to-r from-brand-600 to-surface-600 rounded-[2rem] blur-2xl opacity-20 max-w-md max-h-96 mx-auto mt-20" />
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative backdrop-blur-xl bg-surface-900/40 p-8 rounded-[2rem] shadow-2xl w-full max-w-md border border-white/10"
        >
          <div className="flex flex-col items-center mb-8">
            <div className="bg-surface-800/50 p-4 rounded-2xl mb-4 border border-surface-700/50 shadow-inner">
              <Lock className="w-6 h-6 text-brand-400" />
            </div>
            <h2 className="text-2xl font-bold text-white font-serif tracking-wide">Admin Login</h2>
            <p className="text-surface-400 text-sm mt-1 font-light">Sign in to manage submissions.</p>
            <p className="text-xs text-brand-300 mt-3 bg-brand-900/30 px-3 py-1.5 rounded-lg border border-brand-500/20">Demo Credentials: admin / admin123</p>
          </div>

          <form onSubmit={handleSubmit(onLogin)} className="space-y-5">
            {errorMsg && (
              <div className="p-3 bg-red-900/20 text-red-200 text-sm rounded-xl border border-red-500/30 backdrop-blur-md">
                {errorMsg}
              </div>
            )}
            
            <div>
              <label className="block text-sm font-medium text-surface-300 mb-2">Username</label>
              <input
                {...register("username")}
                type="text"
                className="w-full px-4 py-3 rounded-xl bg-surface-950/50 border border-surface-700/50 text-white placeholder-surface-500 focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/50 outline-none transition-all shadow-inner"
                placeholder="Enter admin username"
              />
              {errors.username && <p className="mt-1.5 text-sm text-red-400">{errors.username.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-surface-300 mb-2">Password</label>
              <input
                {...register("password")}
                type="password"
                className="w-full px-4 py-3 rounded-xl bg-surface-950/50 border border-surface-700/50 text-white placeholder-surface-500 focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/50 outline-none transition-all shadow-inner"
                placeholder="••••••••"
              />
              {errors.password && <p className="mt-1.5 text-sm text-red-400">{errors.password.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 bg-brand-500 hover:bg-brand-400 text-surface-950 rounded-xl font-semibold shadow-[0_0_20px_rgba(234,179,8,0.2)] hover:shadow-[0_0_25px_rgba(234,179,8,0.4)] transition-all flex justify-center items-center mt-4 disabled:opacity-50"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Sign In"}
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-5rem)] p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 backdrop-blur-xl bg-surface-900/40 p-6 rounded-3xl shadow-xl border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-600/10 blur-3xl rounded-full -mr-20 -mt-20 pointer-events-none" />
          <div className="flex items-center gap-4 relative z-10">
            <div className="bg-brand-500/20 p-3 rounded-2xl border border-brand-500/30">
              <LayoutDashboard className="w-6 h-6 text-brand-300" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white font-serif tracking-wide">Inbox Dashboard</h1>
              <p className="text-sm text-surface-400 font-light mt-0.5">Manage all incoming messages from the website.</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="relative z-10 flex items-center gap-2 px-5 py-2.5 text-surface-300 hover:text-red-300 hover:bg-red-900/30 rounded-xl border border-transparent hover:border-red-500/30 transition-all font-medium text-sm"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>

        {isLoading && submissions.length === 0 ? (
          <div className="flex justify-center p-12">
            <Loader2 className="w-8 h-8 animate-spin text-brand-500" />
          </div>
        ) : submissions.length === 0 ? (
          <div className="backdrop-blur-xl bg-surface-900/40 p-12 rounded-3xl border border-white/10 text-center flex flex-col items-center shadow-xl">
            <Mail className="w-16 h-16 text-surface-600 mb-6" />
            <h3 className="text-xl font-medium text-white font-serif">No submissions yet</h3>
            <p className="text-surface-400 mt-2 max-w-sm font-light">When visitors submit messages through the contact form, they will appear here.</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {submissions.map((sub, idx) => (
              <motion.div
                key={sub.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="backdrop-blur-xl bg-surface-900/40 rounded-2xl shadow-xl border border-white/10 hover:border-brand-500/30 transition-all overflow-hidden flex flex-col group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-white/5 mx-[1px] mt-[1px] rounded-[calc(1rem-1px)] pointer-events-none" />
                <div className="p-6 border-b border-surface-700/50 bg-surface-800/30 relative z-10">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-2.5 text-white font-medium tracking-wide">
                      <div className="bg-surface-700/50 p-1.5 rounded-lg">
                        <User className="w-4 h-4 text-brand-300" />
                      </div>
                      {sub.name}
                    </div>
                    <button
                      onClick={() => handleDelete(sub.id)}
                      className="text-surface-500 hover:text-red-400 hover:bg-red-900/30 p-2 rounded-xl transition-all"
                      title="Delete submission"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="text-sm text-surface-300 flex items-center gap-2.5 mb-2 font-light">
                    <Mail className="w-4 h-4 text-surface-500" />
                    <a href={`mailto:${sub.email}`} className="hover:text-brand-400 transition-colors">
                      {sub.email}
                    </a>
                  </div>
                  
                  <div className="text-xs text-surface-400 flex items-center gap-2.5 font-light">
                    <Calendar className="w-4 h-4 text-surface-500" />
                    {new Date(sub.createdAt).toLocaleString(undefined, { 
                      dateStyle: 'medium', 
                      timeStyle: 'short' 
                    })}
                  </div>
                </div>
                
                <div className="p-6 flex-grow relative z-10">
                  <p className="text-surface-200 text-sm whitespace-pre-wrap leading-relaxed font-light">
                    "{sub.message}"
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

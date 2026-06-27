import { useState } from "react";
import { Shield, Trash2, RefreshCw, Lock, Flag, Phone, Calendar, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Report {
  id: string;
  number: string;
  reason: string;
  details: string;
  timestamp: string;
}

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
const ADMIN_KEY = "mohsin@admin2026";

export default function Admin() {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [error, setError] = useState("");
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState("");

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_KEY) {
      setAuthed(true);
      setError("");
      fetchReports();
    } else {
      setError("Wrong password.");
    }
  };

  const fetchReports = async () => {
    setLoading(true);
    setFetchError("");
    try {
      const res = await fetch(`${BASE}/api/admin/reports?key=${encodeURIComponent(ADMIN_KEY)}`);
      const data = await res.json() as { reports: Report[]; total: number };
      setReports(data.reports ?? []);
    } catch {
      setFetchError("Failed to load reports.");
    } finally {
      setLoading(false);
    }
  };

  const deleteReport = async (id: string) => {
    await fetch(`${BASE}/api/admin/reports/${id}?key=${encodeURIComponent(ADMIN_KEY)}`, { method: "DELETE" });
    setReports((prev) => prev.filter((r) => r.id !== id));
  };

  const REASONS: Record<string, string> = {
    blackmail: "Blackmail / Extortion",
    fraud: "Fraud / Scam",
    harassment: "Harassment",
    impersonation: "Impersonation",
    spam: "Spam Calls",
    other: "Other",
  };

  if (!authed) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-sm flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-8 w-full"
        >
          <div className="flex flex-col items-center mb-6">
            <div className="w-14 h-14 rounded-2xl bg-[#f0b429]/10 border border-[#f0b429]/30 flex items-center justify-center mb-3">
              <Lock className="w-6 h-6 text-[#f0b429]" />
            </div>
            <h1 className="text-2xl font-bold text-white">Admin Access</h1>
            <p className="text-white/50 text-sm mt-1">Flagged numbers dashboard</p>
          </div>

          <form onSubmit={login} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#f0b429]/50 focus:ring-1 focus:ring-[#f0b429]/50 text-base"
            />
            {error && <p className="text-[#ff1744] text-sm text-center">{error}</p>}
            <button
              type="submit"
              className="w-full py-3 rounded-xl gradient-bg text-white font-bold active:scale-95 transition-all"
            >
              Login
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Flag className="w-6 h-6 text-[#f0b429]" />
            Flagged Numbers
          </h1>
          <p className="text-white/50 text-sm mt-0.5">{reports.length} report{reports.length !== 1 ? "s" : ""} total</p>
        </div>
        <button
          onClick={fetchReports}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 rounded-xl glass-card text-white/70 hover:text-white text-sm transition-colors"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {fetchError && (
        <div className="glass-card rounded-xl p-4 mb-4 flex items-center gap-3 border-[#ff1744]/30">
          <AlertCircle className="w-5 h-5 text-[#ff1744] shrink-0" />
          <p className="text-white/70 text-sm">{fetchError}</p>
        </div>
      )}

      <AnimatePresence>
        {loading ? (
          <div className="text-center py-16 text-white/40">Loading...</div>
        ) : reports.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <Shield className="w-12 h-12 text-white/20 mx-auto mb-3" />
            <p className="text-white/40">No reports yet.</p>
          </motion.div>
        ) : (
          <div className="space-y-3">
            {reports.map((r) => (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass-card rounded-2xl p-4 border-l-4 border-l-[#f0b429]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <Phone className="w-4 h-4 text-[#f0b429] shrink-0" />
                      <span className="text-white font-mono font-bold text-base">{r.number}</span>
                      <span className="px-2 py-0.5 rounded-full bg-[#f0b429]/10 border border-[#f0b429]/30 text-[#f0b429] text-xs font-semibold">
                        {REASONS[r.reason] ?? r.reason}
                      </span>
                    </div>
                    {r.details && (
                      <p className="text-white/60 text-sm mb-2 leading-relaxed">{r.details}</p>
                    )}
                    <div className="flex items-center gap-1 text-white/30 text-xs">
                      <Calendar className="w-3 h-3" />
                      {new Date(r.timestamp).toLocaleString("en-PK", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </div>
                  </div>
                  <button
                    onClick={() => void deleteReport(r.id)}
                    className="shrink-0 p-2 rounded-xl bg-[#ff1744]/10 hover:bg-[#ff1744]/25 text-[#ff1744]/60 hover:text-[#ff1744] transition-all"
                    title="Delete report"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

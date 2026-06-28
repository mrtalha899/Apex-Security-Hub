import { useState } from "react";
import { Shield, Trash2, RefreshCw, Lock, Flag, Phone, Calendar, AlertCircle, MessageCircle, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Report {
  id: string;
  number: string;
  reason: string;
  details: string;
  reporterName: string;
  reporterPhone: string;
  timestamp: string;
}

interface Feedback {
  id: string;
  name: string;
  message: string;
  timestamp: string;
}

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
const ADMIN_KEY = "mohsin@admin2026";

export default function Admin() {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<"reports" | "feedback">("reports");

  const [reports, setReports] = useState<Report[]>([]);
  const [feedback, setFeedback] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState("");

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_KEY) {
      setAuthed(true);
      setError("");
      fetchAll();
    } else {
      setError("Wrong password.");
    }
  };

  const fetchAll = async () => {
    setLoading(true);
    setFetchError("");
    try {
      const [rRes, fRes] = await Promise.all([
        fetch(`${BASE}/api/admin/reports?key=${encodeURIComponent(ADMIN_KEY)}`),
        fetch(`${BASE}/api/admin/feedback?key=${encodeURIComponent(ADMIN_KEY)}`),
      ]);
      const rData = await rRes.json() as { reports: Report[]; total: number };
      const fData = await fRes.json() as { feedback: Feedback[]; total: number };
      setReports(rData.reports ?? []);
      setFeedback(fData.feedback ?? []);
    } catch {
      setFetchError("Failed to load data.");
    } finally {
      setLoading(false);
    }
  };

  const deleteReport = async (id: string) => {
    await fetch(`${BASE}/api/admin/reports/${id}?key=${encodeURIComponent(ADMIN_KEY)}`, { method: "DELETE" });
    setReports((prev) => prev.filter((r) => r.id !== id));
  };

  const deleteFeedback = async (id: string) => {
    await fetch(`${BASE}/api/admin/feedback/${id}?key=${encodeURIComponent(ADMIN_KEY)}`, { method: "DELETE" });
    setFeedback((prev) => prev.filter((f) => f.id !== id));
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
            <div className="w-14 h-14 rounded-2xl bg-[#7c3aed]/10 border border-[#7c3aed]/30 flex items-center justify-center mb-3">
              <Lock className="w-6 h-6 text-[#7c3aed]" />
            </div>
            <h1 className="text-2xl font-bold text-white">Admin Access</h1>
            <p className="text-white/50 text-sm mt-1">Reports & feedback dashboard</p>
          </div>

          <form onSubmit={login} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#7c3aed]/50 focus:ring-1 focus:ring-[#7c3aed]/50 text-base"
            />
            {error && <p className="text-[#ff1744] text-sm text-center">{error}</p>}
            <button
              type="submit"
              className="w-full py-3 rounded-xl apple-gradient text-white font-bold active:scale-95 transition-all"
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
            <Shield className="w-6 h-6 text-[#7c3aed]" />
            Admin Dashboard
          </h1>
          <p className="text-white/50 text-sm mt-0.5">
            {reports.length} report{reports.length !== 1 ? "s" : ""} · {feedback.length} message{feedback.length !== 1 ? "s" : ""}
          </p>
        </div>
        <button
          onClick={fetchAll}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 rounded-xl glass-card text-white/70 hover:text-white text-sm transition-colors"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setTab("reports")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
            tab === "reports"
              ? "bg-[#7c3aed]/15 border border-[#7c3aed]/40 text-[#7c3aed]"
              : "glass-card text-white/50 hover:text-white"
          }`}
        >
          <Flag className="w-4 h-4" />
          Flagged Numbers
          {reports.length > 0 && (
            <span className="px-1.5 py-0.5 rounded-full bg-[#7c3aed]/20 text-[#7c3aed] text-xs">{reports.length}</span>
          )}
        </button>
        <button
          onClick={() => setTab("feedback")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
            tab === "feedback"
              ? "bg-[#a78bfa]/15 border border-[#a78bfa]/40 text-[#a78bfa]"
              : "glass-card text-white/50 hover:text-white"
          }`}
        >
          <MessageCircle className="w-4 h-4" />
          Messages
          {feedback.length > 0 && (
            <span className="px-1.5 py-0.5 rounded-full bg-[#a78bfa]/20 text-[#a78bfa] text-xs">{feedback.length}</span>
          )}
        </button>
      </div>

      {fetchError && (
        <div className="glass-card rounded-xl p-4 mb-4 flex items-center gap-3 border-[#ff1744]/30">
          <AlertCircle className="w-5 h-5 text-[#ff1744] shrink-0" />
          <p className="text-white/70 text-sm">{fetchError}</p>
        </div>
      )}

      <AnimatePresence mode="wait">
        {loading ? (
          <div className="text-center py-16 text-white/40">Loading...</div>
        ) : tab === "reports" ? (
          reports.length === 0 ? (
            <motion.div key="no-reports" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
              <Shield className="w-12 h-12 text-white/20 mx-auto mb-3" />
              <p className="text-white/40">No reports yet.</p>
            </motion.div>
          ) : (
            <motion.div key="reports-list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
              {reports.map((r) => (
                <motion.div
                  key={r.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="glass-card rounded-2xl p-4 border-l-4 border-l-[#7c3aed]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <Phone className="w-4 h-4 text-[#7c3aed] shrink-0" />
                        <span className="text-white font-mono font-bold text-base">{r.number}</span>
                        <span className="px-2 py-0.5 rounded-full bg-[#7c3aed]/10 border border-[#7c3aed]/30 text-[#7c3aed] text-xs font-semibold">
                          {REASONS[r.reason] ?? r.reason}
                        </span>
                      </div>
                      {r.details && (
                        <p className="text-white/60 text-sm mb-2 leading-relaxed">{r.details}</p>
                      )}
                      {(r.reporterName || r.reporterPhone) && (
                        <div className="flex items-center gap-3 mb-2 text-xs text-white/50 bg-white/[0.03] border border-white/8 rounded-lg px-2.5 py-1.5">
                          {r.reporterName && (
                            <span className="flex items-center gap-1"><User className="w-3 h-3" /> {r.reporterName}</span>
                          )}
                          {r.reporterPhone && (
                            <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {r.reporterPhone}</span>
                          )}
                        </div>
                      )}
                      <div className="flex items-center gap-1 text-white/30 text-xs">
                        <Calendar className="w-3 h-3" />
                        {new Date(r.timestamp).toLocaleString("en-PK", { dateStyle: "medium", timeStyle: "short" })}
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
            </motion.div>
          )
        ) : feedback.length === 0 ? (
          <motion.div key="no-feedback" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
            <MessageCircle className="w-12 h-12 text-white/20 mx-auto mb-3" />
            <p className="text-white/40">No messages yet.</p>
          </motion.div>
        ) : (
          <motion.div key="feedback-list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
            {feedback.map((f) => (
              <motion.div
                key={f.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass-card rounded-2xl p-4 border-l-4 border-l-[#a78bfa]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <User className="w-4 h-4 text-[#a78bfa] shrink-0" />
                      <span className="text-white font-semibold text-sm">{f.name}</span>
                    </div>
                    <p className="text-white/70 text-sm leading-relaxed mb-2">{f.message}</p>
                    <div className="flex items-center gap-1 text-white/30 text-xs">
                      <Calendar className="w-3 h-3" />
                      {new Date(f.timestamp).toLocaleString("en-PK", { dateStyle: "medium", timeStyle: "short" })}
                    </div>
                  </div>
                  <button
                    onClick={() => void deleteFeedback(f.id)}
                    className="shrink-0 p-2 rounded-xl bg-[#ff1744]/10 hover:bg-[#ff1744]/25 text-[#ff1744]/60 hover:text-[#ff1744] transition-all"
                    title="Delete message"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

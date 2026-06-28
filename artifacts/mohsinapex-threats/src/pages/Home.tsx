import { useState } from "react";
import { useLocation } from "wouter";
import { useSearch } from "@workspace/api-client-react";
import type { ErrorType, ErrorResponse } from "@workspace/api-client-react";
import {
  Search, Shield, Server, Lock, UserCheck, AlertTriangle,
  ChevronRight, Activity, AlertOctagon, ArrowRight, ChevronDown,
  Phone, CreditCard, CheckCircle2, AlertCircle, Copy, Info, Flag, X, Send
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

type SearchError = ErrorType<ErrorResponse>;

function getErrorMessage(error: SearchError): { title: string; message: string; color: string } {
  const status = error?.status;
  const apiMsg = (error?.data as { error?: string } | null)?.error;
  if (status === 400) return { title: "Invalid Format", message: apiMsg ?? "Invalid format – please check your input.", color: "#ff1744" };
  if (status === 403) return { title: "Restricted", message: apiMsg ?? "This number is restricted.", color: "#7c3aed" };
  if (status === 404) return { title: "Record Not Available", message: apiMsg ?? "No data found for this entry. Our database covers SIM registrations and CNICs up to 2022. Numbers registered after 2022 or completely inactive SIMs may not appear in results.", color: "#ff9800" };
  if (status === 502) return { title: "Service Unavailable", message: apiMsg ?? "Service temporarily unavailable. Please try again later.", color: "#6d28d9" };
  return { title: "Query Failed", message: apiMsg ?? "Unable to retrieve data. Please try again.", color: "#ff1744" };
}

const STEPS = [
  { n: 1, title: "Stop & Breathe",       desc: "Do not panic or comply. Extortionists rely on your fear — stay calm." },
  { n: 2, title: "Document Everything",   desc: "Screenshot all chats, save call logs, note exact dates before blocking." },
  { n: 3, title: "Block & Report",        desc: "Block on all platforms and use the platform's reporting tools immediately." },
  { n: 4, title: "Contact Authorities",   desc: "File a complaint with FIA Cyber Crime Wing — Helpline: 9911 / fia.gov.pk." },
  { n: 5, title: "Reach Out to Mohsin",   desc: "Get personal guidance. Contact Mohsin Raza directly on WhatsApp for support." },
];

const CONTACTS = [
  { name: "FIA Cyber Crime",  val: "9911 / fia.gov.pk" },
  { name: "NR3C",             val: "nr3c.gov.pk" },
  { name: "PTA Cybercrime",   val: "pta.gov.pk/cybercrime" },
  { name: "Police Emergency", val: "Dial 15" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 280, damping: 24 } },
};
const wordVariants = {
  hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
  visible: (i: number) => ({
    opacity: 1, y: 0, filter: "blur(0px)",
    transition: { delay: i * 0.07, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function Home() {
  const [, setLocation] = useLocation();
  const [safetyOpen, setSafetyOpen] = useState(false);

  // Search state
  const [tab, setTab] = useState<"phone" | "cnic">("phone");
  const [inputValue, setInputValue] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState("");
  const [reportDetails, setReportDetails] = useState("");
  const [reporterName, setReporterName] = useState("");
  const [reporterPhone, setReporterPhone] = useState("");
  const [reportStatus, setReportStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  const searchParams = tab === "phone" ? { phone: inputValue } : { cnic: inputValue };

  const { data, isLoading, error, isFetching } = useSearch(searchParams, {
    query: {
      enabled: isSearching && inputValue.trim().length > 0,
      retry: false,
      staleTime: 1000 * 60 * 5,
    }
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    setIsSearching(true);
  };

  const submitReport = async () => {
    if (!reportReason || !reporterName.trim()) return;
    setReportStatus("sending");
    try {
      const res = await fetch(`${BASE}/api/report`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ number: inputValue, reason: reportReason, details: reportDetails, reporterName: reporterName.trim(), reporterPhone: reporterPhone.trim() }),
      });
      if (res.ok) { setReportStatus("done"); }
      else { setReportStatus("error"); }
    } catch {
      setReportStatus("error");
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text).catch(() => {
      const el = document.createElement("textarea");
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    });
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const activeLoading = isLoading || (isFetching && isSearching);
  const typedError = error as SearchError | null;

  return (
    <div className="container mx-auto px-4 py-4">

      {/* ── Hero ── */}
      <section className="relative flex flex-col items-center justify-center text-center pt-6 pb-8 overflow-hidden">

        {/* Hero ambient glow — capped so it doesn't bleed sideways */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[500px] h-[250px] rounded-full bg-[#7c3aed]/8 blur-[80px] pointer-events-none" />
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[60%] max-w-[280px] h-[130px] rounded-full bg-[#6d28d9]/10 blur-[60px] pointer-events-none animate-float" />

        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
          className="relative inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card mb-5 border-[#7c3aed]/30 animate-float"
        >
          {/* Pulse rings behind dot */}
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[#a78bfa]/50 animate-ping" />
            <span className="relative flex h-2 w-2 rounded-full bg-[#a78bfa]" />
          </span>
          <span className="text-xs font-semibold text-white/85 tracking-widest uppercase">System Online & Secure</span>
          {/* Inner shimmer sweep */}
          <span className="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
            <span
              className="absolute inset-0"
              style={{
                background: "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.12) 50%, transparent 65%)",
                animation: "shimmer-sweep 3s ease-in-out infinite",
              }}
            />
          </span>
        </motion.div>

        {/* Animated headline — grouped so mobile wraps at phrase boundaries */}
        <h1 className="text-[1.65rem] sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-3 leading-tight max-w-2xl drop-shadow-2xl px-1">
          {/* Phrase 1: "Unmask Any" */}
          <motion.span
            custom={0} variants={wordVariants} initial="hidden" animate="visible"
            className="inline-block mr-[0.3em]"
          >Unmask Any</motion.span>
          {/* Phrase 2: "Unknown Number" — keeps these two words together */}
          <motion.span
            custom={1} variants={wordVariants} initial="hidden" animate="visible"
            className="inline-block mr-[0.3em]"
          >
            <span className="text-[#7c3aed]">Unknown</span>{" "}
            <span className="text-[#6d28d9]">Number</span>
          </motion.span>
          {/* Phrase 3: "or CNIC" */}
          <motion.span
            custom={2} variants={wordVariants} initial="hidden" animate="visible"
            className="inline-block mr-[0.3em]"
          >
            or <span className="text-[#a78bfa]">CNIC</span>
          </motion.span>
          {/* Phrase 4: "in Seconds" — keeps these together so no orphan */}
          <motion.span
            custom={3} variants={wordVariants} initial="hidden" animate="visible"
            className="inline-block"
          >in Seconds</motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="text-sm sm:text-base text-white/55 mb-6 max-w-md font-light px-2"
        >
          Real owner · Registered address · Linked SIMs — all from one secure lookup.
        </motion.p>

        {/* ── Full Search Widget ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="w-full max-w-xl"
        >
          {/* PRO badge — centred on mobile */}
          <div className="flex items-center justify-center mb-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card border-[#7c3aed]/30 shadow-[0_0_15px_rgba(124,58,237,0.15)]">
              <Shield className="w-3.5 h-3.5 text-[#7c3aed] shrink-0" />
              <span className="text-xs font-bold text-white tracking-wide whitespace-nowrap">PRO ACCESS ACTIVE</span>
            </div>
          </div>

          <div className="glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#6d28d9]/10 rounded-full blur-[60px] pointer-events-none" />

            {/* Tab switcher */}
            <div className="flex p-1 bg-black/40 rounded-xl mb-5 relative z-10 border border-white/5 w-full">
              <button
                onClick={() => { setTab("phone"); setInputValue(""); setIsSearching(false); }}
                className={`flex-1 py-3 rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-2 min-h-[44px] ${
                  tab === "phone" ? "bg-white/10 text-white shadow-lg border border-white/10" : "text-white/50 hover:text-white"
                }`}
              >
                <Phone className="w-4 h-4 shrink-0" /> Phone
              </button>
              <button
                onClick={() => { setTab("cnic"); setInputValue(""); setIsSearching(false); }}
                className={`flex-1 py-3 rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-2 min-h-[44px] ${
                  tab === "cnic" ? "bg-white/10 text-white shadow-lg border border-white/10" : "text-white/50 hover:text-white"
                }`}
              >
                <CreditCard className="w-4 h-4 shrink-0" /> CNIC
              </button>
            </div>

            {/* Format hint */}
            <div className="flex items-start gap-2 mb-4 px-1 text-xs text-white/40">
              <Info className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#7c3aed]/60" />
              {tab === "phone"
                ? "Accepted: 03XXXXXXXXX (11 digits), 3XXXXXXXXX (10 digits), or 92XXXXXXXXXX (12 digits)"
                : "Accepted: 13 consecutive digits, no dashes (e.g. 3520212345678)"}
            </div>

            {/* Search form */}
            <form onSubmit={handleSearch} className="relative z-10 mb-3">
              <div className="flex flex-col sm:flex-row gap-3 mb-3">
                <div className="relative flex-1">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#7c3aed]/20 flex items-center justify-center pointer-events-none">
                    <Search className="w-3 h-3 text-[#7c3aed]" />
                  </div>
                  <input
                    type={tab === "phone" ? "tel" : "text"}
                    inputMode={tab === "phone" ? "tel" : "numeric"}
                    pattern={tab === "phone" ? "[0-9]*" : "[0-9]{13}"}
                    value={inputValue}
                    onChange={(e) => { setInputValue(e.target.value.replace(/[^0-9]/g, "")); setIsSearching(false); }}
                    placeholder={tab === "phone" ? "03001234567" : "3520212345678"}
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-4 pl-14 pr-4 text-white placeholder:text-white/30 focus:outline-none focus:border-[#7c3aed]/60 focus:ring-2 focus:ring-[#7c3aed]/30 focus:shadow-[0_0_24px_rgba(124,58,237,0.25)] transition-all duration-300 font-mono tracking-wider text-base"
                  />
                </div>
                <button
                  type="submit"
                  disabled={activeLoading || !inputValue.trim()}
                  className="px-6 py-4 rounded-xl apple-gradient text-white font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_20px_rgba(124,58,237,0.4)] active:scale-95 transition-all flex items-center justify-center gap-2 min-h-[56px] sm:min-w-[180px] text-base"
                >
                  {activeLoading ? (
                    <>
                      <Activity className="w-5 h-5 animate-spin" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    "Run Secure Query"
                  )}
                </button>
              </div>
              <p className="text-xs text-white/40 flex items-center gap-1">
                <Shield className="w-3 h-3 shrink-0" /> Queries are end-to-end encrypted and not logged.
              </p>
            </form>
          </div>
        </motion.div>
      </section>

      {/* ── Inline Results ── */}
      <AnimatePresence mode="wait">
        {activeLoading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="flex flex-col items-center justify-center py-12 glass-card rounded-2xl mb-6"
          >
            <div className="w-16 h-16 relative mb-6">
              <div className="absolute inset-0 border-t-2 border-[#7c3aed] rounded-full animate-spin" />
              <div className="absolute inset-2 border-r-2 border-[#6d28d9] rounded-full animate-spin" style={{ animationDirection: "reverse" }} />
              <Shield className="absolute inset-0 m-auto w-6 h-6 text-white/50" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Interfacing with secure database</h3>
            <p className="text-white/50 text-sm animate-pulse text-center px-4">Processing secure request...</p>
          </motion.div>
        )}

        {typedError && !activeLoading && (() => {
          const { title, message, color } = getErrorMessage(typedError);
          return (
            <motion.div
              key="error"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="glass-card rounded-2xl p-5 sm:p-6 flex items-start gap-4 mb-6"
              style={{ borderColor: `${color}40`, backgroundColor: `${color}08` }}
            >
              <div className="p-2 rounded-full shrink-0" style={{ backgroundColor: `${color}20` }}>
                <AlertCircle className="w-5 h-5" style={{ color }} />
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-bold text-white mb-1">{title}</h3>
                <p className="text-sm" style={{ color: `${color}cc` }}>{message}</p>
              </div>
            </motion.div>
          );
        })()}

        {data && !activeLoading && (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-5 mb-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#a78bfa] shrink-0" />
                Record Verified
              </h2>
              {data.type === "cnic" && data.total && (
                <div className="px-4 py-1.5 rounded-full bg-[#6d28d9]/20 border border-[#6d28d9]/40 text-[#7c3aed] font-bold text-sm">
                  {data.total} SIM{data.total > 1 ? "s" : ""} Found
                </div>
              )}
            </div>

            {/* Phone result */}
            {data.type === "phone" && !Array.isArray(data.data) && (
              (!data.data.Name?.trim() && !data.data.ADDRESS?.trim()) ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="rounded-2xl p-6 sm:p-8 border border-[#7c3aed]/25 bg-[#0d0a1a]/95 flex flex-col items-center text-center gap-4"
                >
                  <div className="w-14 h-14 rounded-full bg-[#7c3aed]/15 border border-[#7c3aed]/30 flex items-center justify-center">
                    <Info className="w-7 h-7 text-[#a78bfa]" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg mb-2">Record Not in Current Database</h3>
                    <p className="text-white/65 text-sm leading-relaxed max-w-sm">
                      This SIM or CNIC appears to be registered after 2022. Our database currently holds verified Pakistani records through <span className="text-[#a78bfa] font-semibold">2022 only</span> — newer registrations have not yet been indexed.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#7c3aed]/10 border border-[#7c3aed]/25 text-[#a78bfa] text-xs font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#a78bfa] animate-pulse" />
                    Database coverage: up to 2022
                  </div>
                  <a
                    href="https://whatsapp.com/channel/0029VbD7VcTKbYMDv9CGcB1E"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#25d366]/10 border border-[#25d366]/30 text-[#25d366] font-semibold text-sm hover:bg-[#25d366]/20 hover:border-[#25d366]/50 active:scale-95 transition-all"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#25d366] shrink-0">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.405-.883-.733-1.48-1.64-1.653-1.937-.173-.298-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                    </svg>
                    Contact Admin for Post-2022 Records
                  </a>
                </motion.div>
              ) : (
                <div className="relative p-[1px] rounded-2xl gradient-border-animated">
                  <div className="rounded-2xl p-5 sm:p-8 w-full bg-[#0d0a1a]">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { label: "Full Name",         value: data.data.Name,          id: "name" },
                        { label: "CNIC Number",        value: data.data.CNIC ?? "N/A", id: "cnic-val" },
                        { label: "Mobile Number",      value: data.data.Mobile,        id: "mobile" },
                        { label: "Registered Address", value: data.data.ADDRESS,       id: "address", full: true },
                      ].map((field, fi) => (
                        <motion.div
                          key={field.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: fi * 0.07, duration: 0.3 }}
                          className={`bg-white/[0.07] border border-white/10 rounded-xl p-4 flex flex-col relative ${field.full ? "sm:col-span-2" : ""}`}
                        >
                          <span className="text-[10px] uppercase font-bold text-[#a78bfa]/80 tracking-widest mb-1.5">{field.label}</span>
                          <div className="flex items-center justify-between gap-2 min-w-0">
                            <span className="text-base text-white font-mono break-all leading-tight pr-2">{field.value}</span>
                            <button
                              onClick={() => copyToClipboard(String(field.value), field.id)}
                              className="shrink-0 p-2 rounded-lg bg-white/10 border border-white/10 text-white/70 hover:text-white hover:bg-[#7c3aed]/30 hover:border-[#7c3aed]/40 active:scale-90 transition-all min-w-[36px] min-h-[36px] flex items-center justify-center"
                              title="Copy"
                            >
                              {copiedId === field.id
                                ? <CheckCircle2 className="w-4 h-4 text-[#a78bfa]" />
                                : <Copy className="w-4 h-4" />}
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              )
            )}

            {/* CNIC result */}
            {data.type === "cnic" && Array.isArray(data.data) && (
              <div className="space-y-3">
                {data.data.map((record, index) => (
                  <div key={index} className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-5 border-l-4 border-l-[#7c3aed] hover:border-l-[#6d28d9] transition-colors">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="flex flex-col">
                        <span className="text-[10px] uppercase font-bold text-white/40 tracking-widest mb-1">Name</span>
                        <span className="text-white font-medium text-sm">{record.Name}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] uppercase font-bold text-white/40 tracking-widest mb-1">Mobile</span>
                        <span className="text-white font-mono text-sm flex items-center gap-2 flex-wrap">
                          {record.Mobile}
                          <button
                            onClick={() => copyToClipboard(record.Mobile, `mob-${index}`)}
                            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/50 hover:text-white transition-all min-w-[30px] min-h-[30px] flex items-center justify-center"
                          >
                            {copiedId === `mob-${index}`
                              ? <CheckCircle2 className="w-3 h-3 text-[#a78bfa]" />
                              : <Copy className="w-3 h-3" />}
                          </button>
                        </span>
                      </div>
                      <div className="flex flex-col sm:col-span-3">
                        <span className="text-[10px] uppercase font-bold text-white/40 tracking-widest mb-1">Address</span>
                        <span className="text-white/80 text-sm">{record.ADDRESS}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Report button */}
            <button
              onClick={() => { setReportOpen(true); setReportStatus("idle"); setReportReason(""); setReportDetails(""); setReporterName(""); setReporterPhone(""); }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#ff1744]/8 border border-[#ff1744]/20 text-[#ff1744]/70 hover:text-[#ff1744] hover:border-[#ff1744]/40 hover:bg-[#ff1744]/12 text-sm transition-all"
            >
              <Flag className="w-3.5 h-3.5" />
              Report this number as suspicious
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Report Modal ── */}
      <AnimatePresence>
        {reportOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={(e) => { if (e.target === e.currentTarget) setReportOpen(false); }}
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              className="glass-card rounded-2xl p-6 w-full max-w-md border-[#ff1744]/20"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Flag className="w-4 h-4 text-[#ff1744]" />
                  Report Suspicious Number
                </h3>
                <button onClick={() => setReportOpen(false)} className="p-1 text-white/40 hover:text-white transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {reportStatus === "done" ? (
                <div className="text-center py-6">
                  <CheckCircle2 className="w-12 h-12 text-[#6d28d9] mx-auto mb-3" />
                  <p className="text-white font-bold text-lg mb-1">Report Submitted!</p>
                  <p className="text-white/50 text-sm">Thank you. Mohsin will review it shortly.</p>
                  <button onClick={() => setReportOpen(false)} className="mt-4 px-6 py-2.5 rounded-xl apple-gradient text-white font-bold text-sm active:scale-95 transition-all">
                    Close
                  </button>
                </div>
              ) : (
                <>
                  <div className="mb-4">
                    <p className="text-xs text-white/50 mb-2 uppercase font-bold tracking-wide">Number</p>
                    <p className="text-white font-mono text-base bg-white/5 px-3 py-2 rounded-xl border border-white/10">{inputValue}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div>
                      <p className="text-xs text-white/50 mb-2 uppercase font-bold tracking-wide">Your Name *</p>
                      <input
                        type="text"
                        value={reporterName}
                        onChange={(e) => setReporterName(e.target.value)}
                        placeholder="Your name"
                        className="w-full bg-black/30 border border-white/10 rounded-xl px-3 py-2.5 text-white placeholder:text-white/25 focus:outline-none focus:border-[#ff1744]/40 text-sm"
                      />
                    </div>
                    <div>
                      <p className="text-xs text-white/50 mb-2 uppercase font-bold tracking-wide">Your Number <span className="normal-case text-white/30">(optional)</span></p>
                      <input
                        type="tel"
                        value={reporterPhone}
                        onChange={(e) => setReporterPhone(e.target.value)}
                        placeholder="03XX-XXXXXXX"
                        className="w-full bg-black/30 border border-white/10 rounded-xl px-3 py-2.5 text-white placeholder:text-white/25 focus:outline-none focus:border-[#ff1744]/40 text-sm"
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-xs text-white/50 mb-2 uppercase font-bold tracking-wide">Reason *</p>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { v: "blackmail", l: "Blackmail / Extortion" },
                        { v: "fraud",     l: "Fraud / Scam" },
                        { v: "harassment",l: "Harassment" },
                        { v: "impersonation", l: "Impersonation" },
                        { v: "spam",      l: "Spam Calls" },
                        { v: "other",     l: "Other" },
                      ].map((opt) => (
                        <button
                          key={opt.v}
                          onClick={() => setReportReason(opt.v)}
                          className={`px-3 py-2 rounded-xl text-xs font-semibold text-left transition-all border ${
                            reportReason === opt.v
                              ? "bg-[#ff1744]/20 border-[#ff1744]/50 text-white"
                              : "bg-white/[0.04] border-white/10 text-white/60 hover:border-white/25 hover:text-white"
                          }`}
                        >
                          {opt.l}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mb-5">
                    <p className="text-xs text-white/50 mb-2 uppercase font-bold tracking-wide">Details (optional)</p>
                    <textarea
                      value={reportDetails}
                      onChange={(e) => setReportDetails(e.target.value)}
                      placeholder="Describe what happened..."
                      rows={3}
                      className="w-full bg-black/30 border border-white/10 rounded-xl px-3 py-2.5 text-white placeholder:text-white/25 focus:outline-none focus:border-[#ff1744]/40 text-sm resize-none"
                    />
                  </div>

                  {reportStatus === "error" && (
                    <p className="text-[#ff1744] text-sm mb-3 text-center">Failed to submit. Please try again.</p>
                  )}

                  <button
                    onClick={() => void submitReport()}
                    disabled={!reportReason || !reporterName.trim() || reportStatus === "sending"}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#ff1744]/90 hover:bg-[#ff1744] disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-sm active:scale-95 transition-all"
                  >
                    {reportStatus === "sending" ? (
                      <><Activity className="w-4 h-4 animate-spin" /> Submitting...</>
                    ) : (
                      <><Send className="w-4 h-4" /> Submit Report</>
                    )}
                  </button>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Emergency Safety Panel ── */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="mb-6"
      >
        <button
          onClick={() => setSafetyOpen((v) => !v)}
          className={`w-full flex items-center justify-between gap-3 px-5 py-3.5 rounded-2xl border transition-all duration-300 active:scale-[0.99] ${
            safetyOpen
              ? "bg-[#ff1744]/10 border-[#ff1744]/40 shadow-[0_0_20px_rgba(255,23,68,0.15)]"
              : "glass-card border-[#ff1744]/25 hover:border-[#ff1744]/50"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#ff1744]/20 flex items-center justify-center shrink-0">
              <AlertOctagon className="w-4 h-4 text-[#ff1744]" />
            </div>
            <div className="text-left">
              <p className="text-sm font-bold text-white">Facing a Threat or Blackmail?</p>
              <p className="text-xs text-white/50">Tap to see your 5-step emergency response guide</p>
            </div>
          </div>
          <ChevronDown className={`w-4 h-4 text-white/50 transition-transform duration-300 shrink-0 ${safetyOpen ? "rotate-180" : ""}`} />
        </button>

        <AnimatePresence>
          {safetyOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="glass-card rounded-b-2xl rounded-t-none border-t-0 p-4 mt-0 space-y-4">
                <div className="space-y-2">
                  {STEPS.map((s) => (
                    <div key={s.n} className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] relative overflow-hidden">
                      <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#7c3aed] to-[#6d28d9]" />
                      <div className="w-8 h-8 rounded-full bg-white/8 border border-white/15 flex items-center justify-center shrink-0 font-bold text-sm text-[#7c3aed]">{s.n}</div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-white">{s.title}</p>
                        <p className="text-xs text-white/60 leading-relaxed mt-0.5">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {CONTACTS.map((c) => (
                    <div key={c.name} className="rounded-xl bg-white/[0.04] border border-white/[0.08] p-2.5 text-center">
                      <p className="text-[10px] font-bold text-white/50 uppercase tracking-wider mb-0.5">{c.name}</p>
                      <p className="text-[11px] font-mono text-[#7c3aed]">{c.val}</p>
                    </div>
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-2 pt-1">
                  <a
                    href="https://whatsapp.com/channel/0029VbD7VcTKbYMDv9CGcB1E"
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#0f0b1e] hover:bg-[#008844] active:scale-95 transition-all text-white font-bold text-sm shadow-[0_0_16px_rgba(0,102,51,0.3)]"
                  >
                    <Phone className="w-4 h-4" />
                    Contact Mohsin Raza on WhatsApp
                  </a>
                  <button
                    onClick={() => setLocation("/safety")}
                    className="flex items-center gap-1.5 px-4 py-3 rounded-xl glass-card text-white/70 hover:text-white text-sm transition-colors whitespace-nowrap"
                  >
                    Full Safety Guide <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.section>

      {/* ── Stats ── */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6"
      >
        {[
          { icon: Server,   label: "5+ Networks",    sub: "Live Data" },
          { icon: Activity, label: "24/7 Uptime",    sub: "Platform Status" },
          { icon: Shield,   label: "Premium Access", sub: "Licensed APIs" },
          { icon: Lock,     label: "Encrypted",      sub: "Zero Logging" },
        ].map((stat, i) => (
          <motion.div key={i} variants={itemVariants} className="glass-card rounded-2xl p-4 flex flex-col items-center justify-center text-center group">
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mb-2 group-hover:scale-110 group-hover:bg-[#7c3aed]/10 transition-all duration-300">
              <stat.icon className="w-5 h-5 text-[#7c3aed]" />
            </div>
            <h3 className="text-base font-bold text-white">{stat.label}</h3>
            <p className="text-[10px] font-medium text-[#6d28d9] uppercase tracking-wider">{stat.sub}</p>
          </motion.div>
        ))}
      </motion.section>

      {/* ── Features ── */}
      <section className="mb-6">
        <div className="text-center mb-5">
          <h2 className="text-2xl font-bold text-white mb-1.5">Intelligence Capabilities</h2>
          <p className="text-white/50 max-w-xl mx-auto text-sm">Access powerful tools to verify identities and stay protected in real-time.</p>
        </div>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {[
            { icon: Search,        title: "SIM Lookup",           desc: "Identify the owner of any Pakistani mobile number instantly.", link: "/lookup", accent: "from-[#7c3aed]/15" },
            { icon: UserCheck,     title: "CNIC Reverse Lookup",  desc: "Find all registered SIMs linked to a specific 13-digit CNIC.", link: "/lookup", accent: "from-[#6d28d9]/15" },
            { icon: AlertTriangle, title: "Threat Assessment",    desc: "Identify and report numbers used for blackmail or harassment.", link: "/safety", accent: "from-[#ff1744]/15" },
            { icon: Shield,        title: "Safety Resources",     desc: "Step-by-step actionable guides to protect your digital rights.", link: "/safety", accent: "from-[#a78bfa]/15" },
          ].map((f, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ scale: 1.018, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="glass-card shimmer-card rounded-2xl p-5 flex gap-4 cursor-pointer group relative overflow-hidden"
              onClick={() => setLocation(f.link)}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${f.accent} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400`} />
              <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center border border-white/5 group-hover:border-white/20 transition-colors shrink-0 relative z-10">
                <f.icon className="w-5 h-5 text-white group-hover:text-[#7c3aed] transition-colors" />
              </div>
              <div className="relative z-10 min-w-0">
                <h3 className="text-base font-bold text-white mb-1 flex items-center justify-between">
                  {f.title}
                  <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all text-[#7c3aed]" />
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── API Developer Banner ── */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-4 relative overflow-hidden rounded-2xl p-[1px]"
      >
        <div className="absolute inset-0 apple-gradient" />
        <div className="relative bg-[#09090b] px-6 py-5 md:px-8 md:py-6 rounded-2xl z-10">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="flex-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-[#7c3aed] mb-3 uppercase tracking-wider font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7c3aed] animate-pulse" /> Paid API — Now Available
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-1.5 leading-snug">
                Build Apps on <span className="text-[#7c3aed]">Real Intelligence Data</span>
              </h2>
              <p className="text-white/55 text-sm max-w-md leading-relaxed">
                Get direct REST API access to Pakistan's SIM &amp; CNIC database. JSON responses, sub-3s latency, and 99.9% uptime — integrate in under an hour.
              </p>
            </div>
            <a
              href="https://whatsapp.com/channel/0029VbD7VcTKbYMDv9CGcB1E"
              target="_blank"
              rel="noreferrer"
              className="shrink-0 self-start sm:self-center flex items-center gap-2 px-5 py-3 rounded-xl apple-gradient text-white font-bold whitespace-nowrap shadow-[0_0_18px_rgba(124,58,237,0.35)] hover:shadow-[0_0_28px_rgba(109,40,217,0.5)] active:scale-95 transition-all text-sm"
            >
              Request API Access
            </a>
          </div>
          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-white/[0.07]">
            {["REST / JSON", "Phone Lookup", "CNIC Lookup", "Sub-3s Response", "Per-query Pricing", "Dedicated Support"].map((f) => (
              <span key={f} className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-white/60 text-xs font-mono">{f}</span>
            ))}
          </div>
        </div>
      </motion.section>

    </div>
  );
}

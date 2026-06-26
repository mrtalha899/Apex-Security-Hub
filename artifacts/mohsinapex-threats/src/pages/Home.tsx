import { useState } from "react";
import { useLocation } from "wouter";
import {
  Search, Shield, Server, Lock, UserCheck, AlertTriangle,
  ChevronRight, Activity, AlertOctagon, ArrowRight, ChevronDown, Phone, CreditCard
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const STEPS = [
  { n: 1, title: "Stop & Breathe",       desc: "Do not panic or comply. Extortionists rely on your fear — stay calm." },
  { n: 2, title: "Document Everything",   desc: "Screenshot all chats, save call logs, note exact dates before blocking." },
  { n: 3, title: "Block & Report",        desc: "Block on all platforms and use the platform's reporting tools immediately." },
  { n: 4, title: "Contact Authorities",   desc: "File a complaint with FIA Cyber Crime Wing — Helpline: 9911 / fia.gov.pk." },
  { n: 5, title: "Reach Out to Mohsin",   desc: "Get personal guidance. Contact Mohsin Raza directly on WhatsApp for support." },
];

const CONTACTS = [
  { name: "FIA Cyber Crime",    val: "9911 / fia.gov.pk" },
  { name: "NR3C",               val: "nr3c.gov.pk" },
  { name: "PTA Cybercrime",     val: "pta.gov.pk/cybercrime" },
  { name: "Police Emergency",   val: "Dial 15" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 26 } },
};

export default function Home() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [isCnic, setIsCnic] = useState(false);
  const [safetyOpen, setSafetyOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const query = searchQuery.replace(/\D/g, "");
    const isActuallyCnic = isCnic || query.length === 13;
    const params = new URLSearchParams();
    if (isActuallyCnic) { params.set("cnic", query); params.set("tab", "cnic"); }
    else { params.set("phone", query); params.set("tab", "phone"); }
    setLocation(`/lookup?${params.toString()}`);
  };

  return (
    <div className="container mx-auto px-4 py-4">

      {/* ── Hero ── */}
      <section className="relative flex flex-col items-center justify-center text-center pt-6 pb-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card mb-4 border-[#00d4ff]/30"
        >
          <span className="flex h-2 w-2 rounded-full bg-[#00e676] animate-pulse" />
          <span className="text-xs font-medium text-white/80 tracking-wide uppercase">System Online & Secure</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-3 leading-snug max-w-2xl drop-shadow-2xl"
        >
          Unmask Any{" "}
          <span className="text-[#00d4ff]">Unknown Number</span>{" "}
          or <span className="text-[#a78bfa]">CNIC</span> in Seconds
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="text-sm sm:text-base text-white/55 mb-6 max-w-md font-light px-2"
        >
          Real owner · Registered address · Linked SIMs — all from one secure lookup.
        </motion.p>

        {/* Search bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="w-full max-w-xl"
        >
          {/* Mode toggle pills */}
          <div className="flex items-center gap-2 mb-2 justify-center">
            <button
              type="button"
              onClick={() => setIsCnic(false)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 ${
                !isCnic
                  ? "bg-[#00d4ff]/20 border-[#00d4ff]/60 text-[#00d4ff] shadow-[0_0_10px_rgba(0,212,255,0.2)]"
                  : "bg-white/[0.04] border-white/10 text-white/45 hover:text-white/70 hover:border-white/20"
              }`}
            >
              <Phone className="w-3 h-3" /> SIM / Phone
            </button>
            <button
              type="button"
              onClick={() => setIsCnic(true)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 ${
                isCnic
                  ? "bg-[#7b2ffc]/20 border-[#7b2ffc]/60 text-[#a78bfa] shadow-[0_0_10px_rgba(123,47,252,0.2)]"
                  : "bg-white/[0.04] border-white/10 text-white/45 hover:text-white/70 hover:border-white/20"
              }`}
            >
              <CreditCard className="w-3 h-3" /> CNIC
            </button>
          </div>

          <div className="glass-card rounded-2xl p-2 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-[#00d4ff]/10 to-[#7b2ffc]/10 opacity-50 pointer-events-none" />
            <form onSubmit={handleSearch} className="relative flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1 flex items-center">
                <Search className="absolute left-4 w-4 h-4 text-white/40 pointer-events-none" />
                <input
                  type={isCnic ? "text" : "tel"}
                  inputMode="numeric"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value.replace(/\D/g, ""))}
                  placeholder={isCnic ? "Enter 13-digit CNIC..." : "Enter phone 03XXXXXXXXX..."}
                  autoComplete="off"
                  autoCorrect="off"
                  className="w-full bg-black/20 border border-white/10 rounded-xl py-3.5 pl-11 pr-4 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[#00d4ff]/50 transition-all font-mono text-base"
                />
              </div>
              <button
                type="submit"
                className="group relative px-6 py-3.5 rounded-xl gradient-bg text-white font-bold overflow-hidden shadow-[0_0_18px_rgba(0,212,255,0.35)] hover:shadow-[0_0_28px_rgba(123,47,252,0.5)] active:scale-95 transition-all min-h-[52px]"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <span className="relative flex items-center gap-1.5 whitespace-nowrap">
                  Verify Record <ChevronRight className="w-4 h-4" />
                </span>
              </button>
            </form>
            <div className="flex justify-center items-center gap-1.5 mt-2 text-xs text-white/40">
              <Lock className="w-3 h-3" /> End-to-end encrypted · Zero logging
            </div>
          </div>
        </motion.div>
      </section>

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
          <ChevronDown
            className={`w-4 h-4 text-white/50 transition-transform duration-300 shrink-0 ${safetyOpen ? "rotate-180" : ""}`}
          />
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
                {/* Steps */}
                <div className="space-y-2">
                  {STEPS.map((s) => (
                    <div key={s.n} className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] relative overflow-hidden">
                      <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#00d4ff] to-[#7b2ffc]" />
                      <div className="w-8 h-8 rounded-full bg-white/8 border border-white/15 flex items-center justify-center shrink-0 font-bold text-sm text-[#00d4ff]">
                        {s.n}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-white">{s.title}</p>
                        <p className="text-xs text-white/60 leading-relaxed mt-0.5">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Emergency contacts row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {CONTACTS.map((c) => (
                    <div key={c.name} className="rounded-xl bg-white/[0.04] border border-white/[0.08] p-2.5 text-center">
                      <p className="text-[10px] font-bold text-white/50 uppercase tracking-wider mb-0.5">{c.name}</p>
                      <p className="text-[11px] font-mono text-[#00d4ff]">{c.val}</p>
                    </div>
                  ))}
                </div>

                {/* WhatsApp CTA */}
                <div className="flex flex-col sm:flex-row items-center gap-2 pt-1">
                  <a
                    href="https://wa.me/923254834280"
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#006633] hover:bg-[#008844] active:scale-95 transition-all text-white font-bold text-sm shadow-[0_0_16px_rgba(0,102,51,0.3)]"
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
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mb-2 group-hover:scale-110 group-hover:bg-[#00d4ff]/10 transition-all duration-300">
              <stat.icon className="w-5 h-5 text-[#00d4ff]" />
            </div>
            <h3 className="text-base font-bold text-white">{stat.label}</h3>
            <p className="text-[10px] font-medium text-[#7b2ffc] uppercase tracking-wider">{stat.sub}</p>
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
            { icon: Search,        title: "SIM Lookup",           desc: "Identify the owner of any Pakistani mobile number instantly.", link: "/lookup", accent: "from-[#00d4ff]/15" },
            { icon: UserCheck,     title: "CNIC Reverse Lookup",  desc: "Find all registered SIMs linked to a specific 13-digit CNIC.", link: "/lookup", accent: "from-[#7b2ffc]/15" },
            { icon: AlertTriangle, title: "Threat Assessment",    desc: "Identify and report numbers used for blackmail or harassment.", link: "/safety", accent: "from-[#ff1744]/15" },
            { icon: Shield,        title: "Safety Resources",     desc: "Step-by-step actionable guides to protect your digital rights.", link: "/safety", accent: "from-[#00e676]/15" },
          ].map((f, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ scale: 1.015 }}
              className="glass-card rounded-2xl p-5 flex gap-4 cursor-pointer group relative overflow-hidden"
              onClick={() => setLocation(f.link)}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${f.accent} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400`} />
              <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center border border-white/5 group-hover:border-white/20 transition-colors shrink-0 relative z-10">
                <f.icon className="w-5 h-5 text-white group-hover:text-[#00d4ff] transition-colors" />
              </div>
              <div className="relative z-10 min-w-0">
                <h3 className="text-base font-bold text-white mb-1 flex items-center justify-between">
                  {f.title}
                  <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all text-[#00d4ff]" />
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
        <div className="absolute inset-0 gradient-bg" />
        <div className="relative bg-[#0a0e1a] px-6 py-5 md:px-8 md:py-6 rounded-2xl z-10">
          {/* Top row */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="flex-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-[#00d4ff] mb-3 uppercase tracking-wider font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00d4ff] animate-pulse" /> Paid API — Now Available
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-1.5 leading-snug">
                Build Apps on <span className="text-[#00d4ff]">Real Intelligence Data</span>
              </h2>
              <p className="text-white/55 text-sm max-w-md leading-relaxed">
                Get direct REST API access to Pakistan's SIM &amp; CNIC database. JSON responses, sub-3s latency, and 99.9% uptime — integrate in under an hour.
              </p>
            </div>

            {/* CTA */}
            <a
              href="mailto:talkmohsin.pk@gmail.com?subject=API Access Request"
              className="shrink-0 self-start sm:self-center flex items-center gap-2 px-5 py-3 rounded-xl gradient-bg text-white font-bold whitespace-nowrap shadow-[0_0_18px_rgba(0,212,255,0.35)] hover:shadow-[0_0_28px_rgba(123,47,252,0.5)] active:scale-95 transition-all text-sm"
            >
              Request API Access
            </a>
          </div>

          {/* Feature pills */}
          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-white/[0.07]">
            {[
              "REST / JSON",
              "Phone Lookup",
              "CNIC Lookup",
              "Sub-3s Response",
              "Per-query Pricing",
              "Dedicated Support",
            ].map((f) => (
              <span key={f} className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-white/60 text-xs font-mono">
                {f}
              </span>
            ))}
          </div>
        </div>
      </motion.section>

    </div>
  );
}

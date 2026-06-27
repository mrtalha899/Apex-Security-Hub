import React, { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Shield, Menu, X, ChevronRight, Github, Send, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [fbName, setFbName] = useState("");
  const [fbMsg, setFbMsg] = useState("");
  const [fbState, setFbState] = useState<"idle" | "sending" | "done">("idle");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { href: "/",       label: "Home" },
    { href: "/about",  label: "About" },
    { href: "/safety", label: "Safety" },
    { href: "/faq",    label: "FAQ" },
  ];

  return (
    <div className="min-h-[100dvh] relative flex flex-col overflow-x-hidden selection:bg-[#22d3ee]/25 selection:text-white" style={{fontFamily:"'Inter',-apple-system,BlinkMacSystemFont,'SF Pro Display',sans-serif"}}>
      {/* ── Animated Background System ── */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-1]" aria-hidden="true">

        {/* Layer 1 — Aurora (slowly rotating conic gradient) */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150vw] h-[150vw] animate-aurora"
          style={{
            background: "conic-gradient(from 0deg at 50% 50%, #0c1929 0%, #0c4a6e 15%, #164e63 30%, #155e75 45%, #0c1929 60%, #0e3a4f 75%, #0c4a6e 90%, #0c1929 100%)",
            opacity: 0.22,
            filter: "blur(80px)",
          }}
        />

        {/* Layer 2 — Floating orbs */}
        <div className="absolute top-[-15%] left-[-5%]  w-[55%] h-[55%] rounded-full bg-[#0c4a6e]/40 blur-[120px] animate-blob mix-blend-screen" />
        <div className="absolute top-[10%]  right-[-15%] w-[65%] h-[65%] rounded-full bg-[#164e63]/35 blur-[140px] animate-blob animation-delay-3000 mix-blend-screen" />
        <div className="absolute bottom-[-25%] left-[10%] w-[50%] h-[50%] rounded-full bg-[#155e75]/30 blur-[130px] animate-blob animation-delay-5000 mix-blend-screen" />
        <div className="absolute top-[45%] left-[35%]   w-[35%] h-[35%] rounded-full bg-[#22d3ee]/20 blur-[100px] animate-blob animation-delay-2000 direction-reverse mix-blend-screen" />
        <div className="absolute bottom-[5%] right-[5%]  w-[28%] h-[28%] rounded-full bg-[#0ea5e9]/25 blur-[90px]  animate-blob animation-delay-4000 mix-blend-screen" />

        {/* Layer 3 — Dot grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.055]"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(103,232,249,0.8) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Layer 4 — Scan line sweep */}
        <div
          className="absolute inset-x-0 h-[2px] animate-scan"
          style={{
            background: "linear-gradient(90deg, transparent 0%, rgba(34,211,238,0.0) 15%, rgba(34,211,238,0.6) 40%, rgba(103,232,249,0.9) 50%, rgba(34,211,238,0.6) 60%, rgba(34,211,238,0.0) 85%, transparent 100%)",
            filter: "blur(1px)",
            animationDuration: "10s",
          }}
        />
        <div
          className="absolute inset-x-0 h-[1px] animate-scan animation-delay-5000"
          style={{
            background: "linear-gradient(90deg, transparent 0%, rgba(14,165,233,0.0) 20%, rgba(14,165,233,0.4) 45%, rgba(14,165,233,0.7) 50%, rgba(14,165,233,0.4) 55%, rgba(14,165,233,0.0) 80%, transparent 100%)",
            animationDuration: "14s",
          }}
        />

        {/* Layer 5 — Floating micro-particles */}
        {[
          { left: "8%",  top: "20%", delay: "0s",   dur: "6s" },
          { left: "18%", top: "65%", delay: "1.2s", dur: "7s" },
          { left: "32%", top: "40%", delay: "2.4s", dur: "5s" },
          { left: "48%", top: "75%", delay: "0.8s", dur: "8s" },
          { left: "60%", top: "15%", delay: "3.1s", dur: "6.5s" },
          { left: "72%", top: "55%", delay: "1.7s", dur: "7.5s" },
          { left: "85%", top: "30%", delay: "0.4s", dur: "5.5s" },
          { left: "92%", top: "70%", delay: "2.9s", dur: "9s" },
          { left: "25%", top: "85%", delay: "4.0s", dur: "6.2s" },
          { left: "55%", top: "50%", delay: "1.5s", dur: "8.5s" },
          { left: "78%", top: "88%", delay: "3.5s", dur: "7.2s" },
          { left: "42%", top: "10%", delay: "2.0s", dur: "5.8s" },
        ].map((p, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              left: p.left, top: p.top,
              width: i % 3 === 0 ? "3px" : i % 2 === 0 ? "2px" : "1.5px",
              height: i % 3 === 0 ? "3px" : i % 2 === 0 ? "2px" : "1.5px",
              background: i % 2 === 0 ? "rgba(103,232,249,0.7)" : "rgba(14,165,233,0.6)",
              animation: `particle ${p.dur} ease-in-out infinite`,
              animationDelay: p.delay,
              boxShadow: i % 3 === 0 ? "0 0 6px rgba(34,211,238,0.8)" : "0 0 3px rgba(14,165,233,0.6)",
            }}
          />
        ))}

        {/* Layer 6 — Noise grain texture */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }}
        />
      </div>

      {/* Navigation */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "glass-panel py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 border border-white/10 overflow-hidden">
                <Shield className="w-5 h-5 text-[#22d3ee] relative z-10 group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute inset-0 apple-gradient opacity-20 group-hover:opacity-40 transition-opacity" />
              </div>
              <span className="text-base sm:text-2xl font-bold tracking-tight text-white">
                MohsinApex<span className="text-[#22d3ee]">-</span>Threats
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1 glass-card px-2 py-1 rounded-full">
              {navLinks.map((link) => {
                const isActive = location === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-4 py-2 text-sm font-medium transition-colors ${
                      isActive ? "text-white" : "text-white/60 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="navIndicator"
                        className="absolute inset-0 rounded-full bg-white/10"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Mobile Toggle */}
            <button
              className="md:hidden p-2 text-white/70 hover:text-white min-w-[44px] min-h-[44px] flex items-center justify-center"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-[72px] z-40 p-4 md:hidden"
          >
            <div className="glass-card rounded-2xl overflow-hidden flex flex-col p-2 border border-[#22d3ee]/30 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
              {navLinks.map((link) => {
                const isActive = location === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-4 py-3 rounded-xl flex items-center justify-between transition-colors ${
                      isActive ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <span className="font-medium">{link.label}</span>
                    {isActive && <ChevronRight className="w-4 h-4 text-[#22d3ee]" />}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 pt-16 md:pt-20 pb-12 flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={location}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex-1 flex flex-col"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-white/10 bg-[#030a0f]/80 backdrop-blur-md relative z-10">
        <div className="container mx-auto px-4 py-8 md:py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Shield className="w-5 h-5 text-[#0ea5e9]" />
                <span className="text-base font-bold text-white">MohsinApex-Threats</span>
              </div>
              <p className="text-sm text-white/55 max-w-sm leading-relaxed">
                Pakistan's Premier Digital Safety & Intelligence Platform. Empowering citizens through secure intelligence access.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-white mb-3 text-sm">Quick Links</h4>
              <div className="grid grid-cols-2 gap-y-2 gap-x-4">
                {navLinks.map(link => (
                  <Link key={link.href} href={link.href} className="text-sm text-white/55 hover:text-[#22d3ee] transition-colors">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact / Support */}
            <div>
              <h4 className="font-semibold text-white mb-3 text-sm">Contact Mohsin</h4>
              <div className="space-y-2">
                {/* WhatsApp */}
                <a
                  href="https://whatsapp.com/channel/0029VbD7VcTKbYMDv9CGcB1E"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#0c1929]/15 border border-[#0c1929]/35 text-white hover:bg-[#0c1929]/30 hover:border-[#0c1929]/60 transition-all text-sm font-medium group"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#67e8f9] shrink-0">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.405-.883-.733-1.48-1.64-1.653-1.937-.173-.298-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                  </svg>
                  <span className="group-hover:text-[#67e8f9] transition-colors">WhatsApp Channel</span>
                </a>

                {/* Feedback widget */}
                {fbState === "done" ? (
                  <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#67e8f9]/10 border border-[#67e8f9]/30 text-[#67e8f9] text-sm">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Message sent!</span>
                  </div>
                ) : (
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      if (!fbName.trim() || !fbMsg.trim()) return;
                      setFbState("sending");
                      try {
                        await fetch(`${BASE}/api/feedback`, {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ name: fbName, message: fbMsg }),
                        });
                        setFbState("done");
                        setFbName(""); setFbMsg("");
                      } catch {
                        setFbState("idle");
                      }
                    }}
                    className="rounded-xl bg-white/[0.04] border border-white/10 p-3 space-y-2"
                  >
                    <p className="text-xs text-white/50 font-medium">Send a message / feedback</p>
                    <input
                      required
                      type="text"
                      value={fbName}
                      onChange={e => setFbName(e.target.value)}
                      placeholder="Your name"
                      className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-1.5 text-white text-xs focus:outline-none focus:border-white/30 placeholder:text-white/30"
                    />
                    <textarea
                      required
                      rows={2}
                      value={fbMsg}
                      onChange={e => setFbMsg(e.target.value)}
                      placeholder="Your message..."
                      className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-1.5 text-white text-xs focus:outline-none focus:border-white/30 placeholder:text-white/30 resize-none"
                    />
                    <button
                      type="submit"
                      disabled={fbState === "sending"}
                      className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-[#22d3ee]/15 border border-[#22d3ee]/30 text-[#22d3ee] text-xs font-semibold hover:bg-[#22d3ee]/25 transition-all disabled:opacity-50"
                    >
                      <Send className="w-3 h-3" />
                      {fbState === "sending" ? "Sending…" : "Send"}
                    </button>
                  </form>
                )}

                {/* GitHub */}
                <a
                  href="https://github.com/theofficialmohsin"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white hover:bg-white/10 hover:border-white/25 transition-all text-sm group"
                >
                  <Github className="w-4 h-4 text-white/70 shrink-0" />
                  <span className="group-hover:text-white transition-colors text-white/70">@theofficialmohsin</span>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-xs text-white/35">© 2026 MohsinApex-Threats. All rights reserved.</p>
            <p className="text-xs text-white/35">For legitimate verification purposes only.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

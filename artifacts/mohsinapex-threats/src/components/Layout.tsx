import React, { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Shield, Menu, X, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/lookup", label: "Lookup" },
    { href: "/about", label: "About" },
    { href: "/safety", label: "Safety" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <div className="min-h-[100dvh] relative flex flex-col font-sans selection:bg-[#00d4ff]/30 selection:text-white">
      {/* Background Animations */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-1]">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#00d4ff]/20 blur-[120px] animate-blob mix-blend-screen" />
        <div className="absolute top-[20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-[#7b2ffc]/20 blur-[120px] animate-blob animation-delay-2000 mix-blend-screen" />
        <div className="absolute bottom-[-20%] left-[20%] w-[40%] h-[40%] rounded-full bg-[#006633]/20 blur-[120px] animate-blob animation-delay-4000 mix-blend-screen" />
        {/* Subtle noise overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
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
                <Shield className="w-5 h-5 text-[#00d4ff] relative z-10 group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute inset-0 gradient-bg opacity-20 group-hover:opacity-40 transition-opacity" />
              </div>
              <span className="text-base sm:text-2xl font-bold tracking-tight text-white">
                MohsinApex<span className="text-[#00d4ff]">-</span>Threats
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

            <div className="hidden md:flex items-center">
              <Link href="/lookup" className="relative group overflow-hidden rounded-full p-[1px]">
                <span className="absolute inset-0 gradient-bg opacity-70 group-hover:opacity-100 transition-opacity" />
                <div className="relative bg-[#0a0e1a] px-5 py-2 rounded-full flex items-center gap-2 group-hover:bg-transparent transition-colors duration-300">
                  <span className="text-sm font-semibold text-white">Pro Access</span>
                  <ChevronRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button 
              className="md:hidden p-2 text-white/70 hover:text-white"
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
            <div className="glass-card rounded-2xl overflow-hidden flex flex-col p-2 border border-[#00d4ff]/30 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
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
                    {isActive && <ChevronRight className="w-4 h-4 text-[#00d4ff]" />}
                  </Link>
                );
              })}
              <div className="mt-2 pt-2 border-t border-white/10 px-2">
                <Link href="/lookup" className="flex items-center justify-center gap-2 w-full py-3 rounded-xl gradient-bg text-white font-medium shadow-[0_0_15px_rgba(0,212,255,0.3)]">
                  Pro Access
                </Link>
              </div>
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
      <footer className="mt-auto border-t border-white/10 bg-[#0a0e1a]/80 backdrop-blur-md relative z-10">
        <div className="container mx-auto px-4 py-8 md:py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-6 h-6 text-[#7b2ffc]" />
                <span className="text-lg font-bold text-white">MohsinApex-Threats</span>
              </div>
              <p className="text-sm text-white/60 max-w-sm">
                Pakistan's Premier Digital Safety & Intelligence Platform. Empowering citizens through secure intelligence access.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <div className="grid grid-cols-2 gap-2">
                {navLinks.map(link => (
                  <Link key={link.href} href={link.href} className="text-sm text-white/60 hover:text-[#00d4ff] transition-colors">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Urgent Support</h4>
              <p className="text-sm text-white/60 mb-4">Facing a digital threat? Contact for immediate guidance.</p>
              <a 
                href="https://wa.me/923254834280" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#006633]/20 border border-[#006633]/40 text-white hover:bg-[#006633]/40 transition-colors text-sm font-medium"
              >
                WhatsApp Support
              </a>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/40">
              © 2026 MohsinRaza – MohsinApex-Threats. All rights reserved.
            </p>
            <p className="text-xs text-white/40">
              For legitimate verification purposes only.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

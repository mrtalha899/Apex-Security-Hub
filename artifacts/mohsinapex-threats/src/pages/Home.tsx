import { useState } from "react";
import { useLocation } from "wouter";
import { Search, Shield, Server, Lock, UserCheck, AlertTriangle, ChevronRight, Activity } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [isCnic, setIsCnic] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    // Auto detect CNIC if it's 13 digits and no toggle set
    const query = searchQuery.replace(/\D/g, "");
    const isActuallyCnic = isCnic || query.length === 13;
    
    // Navigate with state
    const params = new URLSearchParams();
    if (isActuallyCnic) {
      params.set("cnic", query);
      params.set("tab", "cnic");
    } else {
      params.set("phone", query);
      params.set("tab", "phone");
    }
    
    setLocation(`/lookup?${params.toString()}`);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center min-h-[60vh] text-center pt-10 pb-20">
        
        {/* Floating particles background effect could go here */}
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card mb-6 border-[#00d4ff]/30"
        >
          <span className="flex h-2 w-2 rounded-full bg-[#00e676] animate-pulse"></span>
          <span className="text-xs font-medium text-white/80 tracking-wide uppercase">System Online & Secure</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tighter text-white mb-6 leading-tight max-w-4xl drop-shadow-2xl"
        >
          MohsinApex<span className="text-[#00d4ff]">-</span>Threats
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg md:text-xl text-white/60 mb-8 sm:mb-10 max-w-2xl font-light px-2"
        >
          Pakistan's Premier Digital Safety & Intelligence Platform. Empowering citizens with military-grade verification tools.
        </motion.p>

        {/* Quick Search */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="w-full max-w-2xl"
        >
          <div className="glass-card rounded-2xl p-2 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-[#00d4ff]/10 to-[#7b2ffc]/10 opacity-50 pointer-events-none" />
            
            <form onSubmit={handleSearch} className="relative flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1 flex items-center">
                <Search className="absolute left-4 w-5 h-5 text-white/40 pointer-events-none" />
                <input
                  type="search"
                  inputMode="numeric"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Enter Phone (03XX) or CNIC (13 digits)..."
                  autoComplete="off"
                  autoCorrect="off"
                  className="w-full bg-black/20 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[#00d4ff]/50 transition-all font-mono text-base"
                />
              </div>
              <button
                type="submit"
                className="group relative px-6 sm:px-8 py-4 rounded-xl gradient-bg text-white font-bold overflow-hidden shadow-[0_0_20px_rgba(0,212,255,0.4)] hover:shadow-[0_0_30px_rgba(123,47,252,0.6)] active:scale-95 transition-all min-h-[56px]"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
                <span className="relative flex items-center gap-2">
                  Verify Record <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            </form>
            
            <div className="flex justify-center items-center gap-4 mt-3 text-xs text-white/50">
              <label className="flex items-center gap-2 cursor-pointer hover:text-white transition-colors">
                <input 
                  type="checkbox" 
                  checked={isCnic}
                  onChange={(e) => setIsCnic(e.target.checked)}
                  className="rounded border-white/20 bg-white/5 text-[#00d4ff] focus:ring-[#00d4ff] focus:ring-offset-0 focus:ring-offset-transparent"
                />
                Force CNIC Format
              </label>
              <span className="hidden sm:inline">•</span>
              <span className="flex items-center gap-1"><Lock className="w-3 h-3" /> Secure 256-bit Encryption</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <motion.section 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20"
      >
        {[
          { icon: Server, label: "5+ Networks", sub: "Live Data" },
          { icon: Activity, label: "24/7 Uptime", sub: "Platform Status" },
          { icon: Shield, label: "Premium Access", sub: "Licensed APIs" },
          { icon: Lock, label: "Encrypted", sub: "Zero Logging" },
        ].map((stat, i) => (
          <motion.div key={i} variants={itemVariants} className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center text-center group">
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 group-hover:bg-[#00d4ff]/10">
              <stat.icon className="w-6 h-6 text-[#00d4ff]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-1">{stat.label}</h3>
            <p className="text-xs font-medium text-[#7b2ffc] uppercase tracking-wider">{stat.sub}</p>
          </motion.div>
        ))}
      </motion.section>

      {/* Features Grid */}
      <section className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Intelligence Capabilities</h2>
          <p className="text-white/50 max-w-2xl mx-auto">Access powerful tools designed to uncover digital footprints and verify identities in real-time.</p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {[
            { 
              icon: Search, 
              title: "SIM Lookup", 
              desc: "Identify owner details of any Pakistani mobile number instantly using our premium intelligence network.",
              link: "/lookup",
              accent: "from-[#00d4ff]/20 to-transparent"
            },
            { 
              icon: UserCheck, 
              title: "CNIC Reverse Lookup", 
              desc: "Discover all registered mobile numbers associated with a specific 13-digit Computerized National Identity Card.",
              link: "/lookup",
              accent: "from-[#7b2ffc]/20 to-transparent"
            },
            { 
              icon: AlertTriangle, 
              title: "Threat Assessment", 
              desc: "Report and analyze suspicious numbers used for blackmail, extortion, or harassment.",
              link: "/safety",
              accent: "from-[#ff1744]/20 to-transparent"
            },
            { 
              icon: Shield, 
              title: "Safety Resources", 
              desc: "Access step-by-step actionable guides to protect your digital sovereignty and legal rights.",
              link: "/safety",
              accent: "from-[#00e676]/20 to-transparent"
            }
          ].map((feature, i) => (
            <motion.div 
              key={i} 
              variants={itemVariants}
              whileHover={{ scale: 1.02, rotateX: 2, rotateY: -2 }}
              style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
            >
              <div 
                className="glass-card rounded-3xl p-8 h-full flex flex-col relative overflow-hidden cursor-pointer group"
                onClick={() => setLocation(feature.link)}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mb-6 border border-white/5 group-hover:border-white/20 transition-colors">
                    <feature.icon className="w-7 h-7 text-white group-hover:text-[#00d4ff] transition-colors" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3 flex items-center justify-between">
                    {feature.title}
                    <ChevronRight className="w-5 h-5 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-[#00d4ff]" />
                  </h3>
                  <p className="text-white/60 leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
      
      {/* Pro Banner */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-10 relative overflow-hidden rounded-3xl p-[1px]"
      >
        <div className="absolute inset-0 gradient-bg" />
        <div className="relative bg-[#0a0e1a] p-8 md:p-12 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-[#00d4ff] mb-4 uppercase tracking-wider">
              <Shield className="w-3 h-3" /> Pro Verification
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">Need Uncompromising Accuracy?</h2>
            <p className="text-white/60 max-w-xl">
              MohsinApex-Threats utilizes paid, licensed intelligence APIs to deliver verified records that free tools cannot access.
            </p>
          </div>
          <button 
            onClick={() => setLocation("/lookup")}
            className="px-8 py-4 rounded-xl gradient-bg text-white font-bold whitespace-nowrap shadow-[0_0_20px_rgba(0,212,255,0.4)] hover:shadow-[0_0_30px_rgba(123,47,252,0.6)] transition-all hover:scale-105"
          >
            Access Intelligence Tool
          </button>
        </div>
      </motion.section>
    </div>
  );
}

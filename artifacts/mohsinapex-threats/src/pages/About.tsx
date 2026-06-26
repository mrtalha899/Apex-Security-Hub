import { Shield, Code2, Database, Lock, Globe, Server, Terminal, Layers } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0 }
  };

  const skills = [
    { icon: Globe,    label: "Frontend Development" },
    { icon: Server,   label: "Backend Development" },
    { icon: Terminal, label: "HTML / CSS / Python" },
    { icon: Code2,    label: "React / Next.js / Node.js" },
    { icon: Database, label: "API Integration & Security" },
    { icon: Lock,     label: "Cryptography & Encryption" },
    { icon: Layers,   label: "Full Stack Architecture" },
    { icon: Shield,   label: "Threat Intelligence" },
  ];

  return (
    <div className="container mx-auto px-4 py-6 max-w-5xl">
      {/* Hero card */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-card rounded-2xl p-6 md:p-8 mb-6 relative overflow-hidden text-center flex flex-col items-center border-[#00d4ff]/20"
      >
        <div className="absolute top-0 inset-x-0 h-0.5 gradient-bg" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] bg-[#7b2ffc]/10 blur-[80px] rounded-full pointer-events-none" />

        <div className="w-24 h-24 rounded-full glass-panel border-2 border-[#00d4ff]/50 flex items-center justify-center mb-4 relative z-10 shadow-[0_0_24px_rgba(0,212,255,0.2)] p-1.5">
          <div className="w-full h-full rounded-full bg-gradient-to-br from-[#0a0e1a] to-[#1a1f3c] flex items-center justify-center">
            <Shield className="w-10 h-10 text-[#00d4ff]" />
          </div>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-white mb-1 relative z-10">Mohsin Raza</h1>
        <p className="text-base text-[#00d4ff] font-medium tracking-wide mb-4 uppercase relative z-10">
          Full Stack Developer & Digital Security Expert
        </p>
        <p className="text-white/70 max-w-2xl leading-relaxed text-sm sm:text-base relative z-10 font-light">
          A dedicated Full Stack Developer based in Pakistan with a deep passion for digital security, privacy rights, and citizen empowerment. With expertise in web technologies and cybersecurity, Mohsin built MohsinApex-Threats to give ordinary Pakistanis access to the same intelligence tools previously only available to institutions.
        </p>
      </motion.div>

      <div className="space-y-5">
        {/* Mission + skills */}
        <div className="space-y-5">
          <motion.section
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-2xl p-5"
          >
            <h2 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#7b2ffc]/20 flex items-center justify-center">
                <Shield className="w-3.5 h-3.5 text-[#7b2ffc]" />
              </div>
              Why I Built This
            </h2>
            <div className="space-y-2.5 text-white/70 leading-relaxed text-sm font-light">
              <p>
                In Pakistan's rapidly expanding digital landscape, cybercrimes like blackmail, extortion, and impersonation have grown exponentially. Victims often feel powerless against anonymous threats because they lack the tools to verify who they're dealing with.
              </p>
              <p>
                MohsinApex-Threats was built on the belief that <strong className="text-white font-medium">digital safety is a fundamental right, not a luxury</strong>. By providing secure access to licensed intelligence data, this platform levels the playing field for every Pakistani citizen.
              </p>
              <p>My mission: a safer, more transparent digital Pakistan where technology protects the vulnerable.</p>
            </div>
          </motion.section>

          <motion.section
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="text-base font-bold text-white mb-3 pl-1">Technical Expertise</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2 text-xs sm:text-sm text-white/80 hover:bg-white/10 hover:border-[#00d4ff]/30 transition-colors"
                >
                  <skill.icon className="w-3.5 h-3.5 text-[#00d4ff] shrink-0" />
                  {skill.label}
                </motion.div>
              ))}
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
}

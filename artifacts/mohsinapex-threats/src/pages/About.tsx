import { Shield, Mail, Github, ExternalLink, Code2, Database, Lock, Globe, Server, Terminal, Layers } from "lucide-react";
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Left — mission + skills */}
        <div className="md:col-span-2 space-y-5">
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

        {/* Right — contact */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-3"
        >
          <h3 className="text-base font-bold text-white mb-2 pl-1">Direct Contact</h3>

          {/* WhatsApp */}
          <motion.a
            variants={itemVariants}
            href="https://wa.me/923254834280"
            target="_blank"
            rel="noreferrer"
            className="flex items-center p-3.5 glass-card rounded-xl hover:border-[#00e676]/50 group transition-colors"
          >
            <div className="w-10 h-10 rounded-xl bg-[#00e676]/20 flex items-center justify-center mr-3 shrink-0">
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#00e676]">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.405-.883-.733-1.48-1.64-1.653-1.937-.173-.298-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
              </svg>
            </div>
            <div className="min-w-0">
              <p className="text-white/50 text-[10px] font-bold uppercase tracking-wider">WhatsApp</p>
              <p className="text-white text-sm font-medium group-hover:text-[#00e676] transition-colors">+92 325 4834280</p>
            </div>
            <ExternalLink className="w-3.5 h-3.5 ml-auto text-white/30 group-hover:text-[#00e676] transition-colors shrink-0" />
          </motion.a>

          {/* GitHub */}
          <motion.a
            variants={itemVariants}
            href="https://github.com/theofficialmohsin"
            target="_blank"
            rel="noreferrer"
            className="flex items-center p-3.5 glass-card rounded-xl hover:border-white/30 group transition-colors"
          >
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mr-3 shrink-0">
              <Github className="w-5 h-5 text-white/80" />
            </div>
            <div className="min-w-0">
              <p className="text-white/50 text-[10px] font-bold uppercase tracking-wider">GitHub</p>
              <p className="text-white text-sm font-medium group-hover:text-white transition-colors">@theofficialmohsin</p>
            </div>
            <ExternalLink className="w-3.5 h-3.5 ml-auto text-white/30 group-hover:text-white transition-colors shrink-0" />
          </motion.a>

          {/* Email */}
          <motion.a
            variants={itemVariants}
            href="mailto:talkmohsin.pk@gmail.com"
            className="flex items-center p-3.5 glass-card rounded-xl hover:border-[#00d4ff]/50 group transition-colors"
          >
            <div className="w-10 h-10 rounded-xl bg-[#00d4ff]/10 flex items-center justify-center mr-3 shrink-0">
              <Mail className="w-5 h-5 text-[#00d4ff]" />
            </div>
            <div className="min-w-0 overflow-hidden">
              <p className="text-white/50 text-[10px] font-bold uppercase tracking-wider">Email</p>
              <p className="text-white text-sm font-medium group-hover:text-[#00d4ff] transition-colors truncate">talkmohsin.pk@gmail.com</p>
            </div>
            <ExternalLink className="w-3.5 h-3.5 ml-auto text-white/30 group-hover:text-[#00d4ff] transition-colors shrink-0" />
          </motion.a>
        </motion.div>
      </div>
    </div>
  );
}

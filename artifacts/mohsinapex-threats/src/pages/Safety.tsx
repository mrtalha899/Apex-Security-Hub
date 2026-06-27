import { Shield, AlertOctagon, Smartphone, Lock, EyeOff, Scale, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Safety() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-5xl">
      {/* Header */}
      <div className="text-center mb-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-12 h-12 rounded-full bg-[#00e676]/20 flex items-center justify-center mx-auto mb-3 border border-[#00e676]/40 shadow-[0_0_16px_rgba(0,230,118,0.2)]"
        >
          <Shield className="w-6 h-6 text-[#00e676]" />
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl sm:text-4xl font-bold text-white mb-2"
        >
          Stay Safe Online – <span className="text-[#f0b429]">Know Your Rights</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-white/60 max-w-xl mx-auto text-sm"
        >
          A comprehensive guide for Pakistani citizens on handling digital threats, harassment, and cyber fraud.
        </motion.p>
      </div>

      {/* Threat Scenarios */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6"
      >
        {[
          { icon: AlertOctagon, title: "Blackmail & Extortion", desc: "Threats to release private content unless demands are met.", color: "#ff1744" },
          { icon: EyeOff,       title: "Harassment & Stalking", desc: "Repeated unwanted messages, calls, or tracking online.", color: "#10b981" },
          { icon: Scale,        title: "Impersonation & Fraud", desc: "Fake profiles using your identity to scam others.", color: "#f0b429" },
          { icon: Smartphone,   title: "Cyberbullying",         desc: "Coordinated campaigns to humiliate or damage reputation.", color: "#00e676" },
        ].map((threat, i) => (
          <motion.div key={i} variants={itemVariants} className="glass-card p-4 rounded-xl flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-white/5 shrink-0" style={{ color: threat.color, border: `1px solid ${threat.color}40` }}>
              <threat.icon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white mb-1">{threat.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{threat.desc}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* 5-Step Action Plan */}
      <section className="mb-6">
        <h2 className="text-xl font-bold text-white mb-4 text-center">5-Step Emergency Response Guide</h2>
        <div className="space-y-2.5">
          {[
            { step: 1, title: "Stop & Breathe",        desc: "Do not panic or comply with threats. Extortionists rely on fear and urgency to control you." },
            { step: 2, title: "Document Everything",    desc: "Take screenshots of all chats, save audio/video files, record call logs, and note exact dates/times before blocking." },
            { step: 3, title: "Block & Report",         desc: "Block the perpetrator on all platforms. Use the platform's native reporting tools to flag the account." },
            { step: 4, title: "Contact Authorities",    desc: "File an official complaint with the FIA Cyber Crime Wing online or via their helpline: 9911." },
            { step: 5, title: "Reach Out to Mohsin",    desc: "You are not alone. Contact Mohsin Raza for personal, confidential guidance on securing your digital footprint." },
          ].map((action) => (
            <motion.div
              key={action.step}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card rounded-xl p-4 flex gap-4 items-start relative overflow-hidden group"
            >
              <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#f0b429] to-[#10b981]" />
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0 border border-white/20 font-bold text-lg text-[#f0b429] group-hover:scale-110 transition-transform">
                {action.step}
              </div>
              <div>
                <h3 className="text-base font-bold text-white mb-0.5">{action.title}</h3>
                <p className="text-white/65 text-sm leading-relaxed">{action.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA + Contacts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative p-[1px] rounded-2xl overflow-hidden gradient-border-animated"
        >
          <div className="glass-card bg-[#050f09]/90 rounded-2xl p-6 h-full flex flex-col border-none items-center text-center justify-center relative z-10">
            <div className="w-12 h-12 rounded-full bg-[#ff1744]/20 flex items-center justify-center mb-4 border border-[#ff1744]/40 animate-pulse">
              <AlertOctagon className="w-6 h-6 text-[#ff1744]" />
            </div>
            <h2 className="text-xl font-bold text-white mb-2">Need Immediate Guidance?</h2>
            <p className="text-white/65 mb-5 max-w-xs text-sm">
              Facing active harassment, blackmail, or digital threats? Reach out directly — completely confidential.
            </p>
            <a
              href="https://whatsapp.com/channel/0029VbD7VcTKbYMDv9CGcB1E"
              target="_blank"
              rel="noreferrer"
              className="w-full px-6 py-3.5 rounded-xl bg-[#006633] text-white font-bold flex items-center justify-center gap-2 hover:bg-[#008844] active:scale-95 transition-all text-sm shadow-[0_0_16px_rgba(0,102,51,0.35)]"
            >
              Contact Mohsin on WhatsApp <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-2xl p-5"
        >
          <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#f0b429]" /> Official Emergency Contacts
          </h3>
          <div className="space-y-2.5">
            {[
              { name: "FIA Cyber Crime Wing",    contact: "Helpline: 9911 / fia.gov.pk" },
              { name: "National Response Centre", contact: "nr3c.gov.pk" },
              { name: "PTA Cyber Crimes",         contact: "pta.gov.pk/cybercrime" },
              { name: "Police Emergency",         contact: "Dial 15" },
            ].map((c, i) => (
              <div key={i} className="flex justify-between items-center p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/8 transition-colors gap-2">
                <span className="font-semibold text-white/90 text-sm">{c.name}</span>
                <span className="text-[#f0b429] font-mono text-xs shrink-0">{c.contact}</span>
              </div>
            ))}
          </div>

          {/* Educational tips */}
          <div className="mt-4 pt-3 border-t border-white/10">
            <p className="text-xs font-bold text-white/50 uppercase tracking-wider mb-2">Stay Protected</p>
            <div className="flex flex-wrap gap-2">
              {["Use strong passwords", "Enable 2FA", "Never share OTPs", "Verify before trusting", "Report scams"].map((tip) => (
                <span key={tip} className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-white/60 text-xs">
                  {tip}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

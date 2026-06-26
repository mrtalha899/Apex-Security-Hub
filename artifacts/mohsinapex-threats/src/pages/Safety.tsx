import { Shield, AlertOctagon, Smartphone, Lock, EyeOff, Scale, HelpCircle, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Safety() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="text-center mb-12">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-16 h-16 rounded-full bg-[#00e676]/20 flex items-center justify-center mx-auto mb-4 border border-[#00e676]/40 shadow-[0_0_20px_rgba(0,230,118,0.2)]"
        >
          <Shield className="w-8 h-8 text-[#00e676]" />
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-white mb-4"
        >
          Stay Safe Online – <span className="text-[#00d4ff]">Know Your Rights</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-white/60 max-w-2xl mx-auto text-lg"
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
        className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16"
      >
        {[
          { icon: AlertOctagon, title: "Blackmail & Extortion", desc: "Threats to release private photos or information unless demands (money/favors) are met.", color: "#ff1744" },
          { icon: EyeOff, title: "Harassment & Stalking", desc: "Repeated unwanted messages, calls, or tracking across digital platforms.", color: "#7b2ffc" },
          { icon: Scale, title: "Impersonation & Fraud", desc: "Someone creating fake profiles using your identity or scamming people in your name.", color: "#00d4ff" },
          { icon: Smartphone, title: "Cyberbullying", desc: "Coordinated campaigns to humiliate, defame, or damage reputation online.", color: "#00e676" }
        ].map((threat, i) => (
          <motion.div key={i} variants={itemVariants} className="glass-card p-6 rounded-2xl flex items-start gap-4 hover:bg-white/5 transition-colors">
            <div className="p-3 rounded-xl bg-white/5" style={{ color: threat.color, border: `1px solid ${threat.color}40` }}>
              <threat.icon className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">{threat.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{threat.desc}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* 5 Step Action Plan */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">Actionable Response Guide</h2>
        <div className="space-y-4">
          {[
            { step: 1, title: "Stop & Breathe", desc: "Do not panic or comply with threats. Extortionists rely on fear and urgency to control you." },
            { step: 2, title: "Document Everything", desc: "Take screenshots of all chats, save audio/video files, record call logs, and note exact dates/times before blocking." },
            { step: 3, title: "Block & Report", desc: "Block the perpetrator on all platforms. Use the platform's native reporting tools to flag the account." },
            { step: 4, title: "Contact Authorities", desc: "File an official complaint with the FIA Cyber Crime Wing online or via their helpline." },
            { step: 5, title: "Reach Out", desc: "You are not alone. Contact Mohsin Raza for personal guidance on securing your digital footprint." }
          ].map((action) => (
            <motion.div 
              key={action.step}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl p-6 flex flex-col sm:flex-row gap-6 items-start sm:items-center relative overflow-hidden group"
            >
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#00d4ff] to-[#7b2ffc]" />
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0 border border-white/20 font-mono text-2xl font-bold text-[#00d4ff] group-hover:scale-110 transition-transform">
                {action.step}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">{action.title}</h3>
                <p className="text-white/70">{action.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA & Emergency Contacts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative p-[1px] rounded-3xl overflow-hidden gradient-border-animated"
        >
          <div className="glass-card bg-[#0a0e1a]/90 rounded-3xl p-8 h-full flex flex-col border-none items-center text-center justify-center relative z-10">
            <div className="w-16 h-16 rounded-full bg-[#ff1744]/20 flex items-center justify-center mb-6 border border-[#ff1744]/40 animate-pulse">
              <AlertOctagon className="w-8 h-8 text-[#ff1744]" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-4">Need Immediate Guidance?</h2>
            <p className="text-white/70 mb-8 max-w-sm">
              If you are facing active harassment, blackmail, or digital threats, reach out directly. Everything is strictly confidential.
            </p>
            <a 
              href="https://wa.me/923254834280" 
              target="_blank" 
              rel="noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#006633] text-white font-bold flex items-center justify-center gap-2 hover:bg-[#008844] transition-colors shadow-[0_0_20px_rgba(0,102,51,0.4)]"
            >
              Contact on WhatsApp <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-3xl p-8"
        >
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Shield className="w-5 h-5 text-[#00d4ff]" /> Official Emergency Contacts
          </h3>
          <div className="space-y-4">
            {[
              { name: "FIA Cyber Crime Wing", contact: "Helpline: 9911 / fia.gov.pk" },
              { name: "National Response Centre", contact: "nr3c.gov.pk" },
              { name: "PTA Cyber Crimes", contact: "pta.gov.pk/cybercrime" },
              { name: "Police Emergency", contact: "Dial 15" }
            ].map((contact, i) => (
              <div key={i} className="flex justify-between items-center p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                <span className="font-semibold text-white/90">{contact.name}</span>
                <span className="text-[#00d4ff] font-mono text-sm">{contact.contact}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

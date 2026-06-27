import { useState } from "react";
import { Mail, MessageSquare, Clock, Send, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setTimeout(() => setIsSubmitted(true), 800);
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Get in Touch</h1>
        <p className="text-white/60 text-lg max-w-2xl mx-auto">
          Whether you need urgent assistance regarding a digital threat, or want to inquire about premium access, I am here to help.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Contact Info Column */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 space-y-6"
        >
          <a 
            href="https://whatsapp.com/channel/0029VbD7VcTKbYMDv9CGcB1E" 
            target="_blank" 
            rel="noreferrer"
            className="block relative p-[1px] rounded-3xl overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#00e676] to-[#006633] opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="glass-card bg-[#050f09]/95 rounded-3xl p-8 relative z-10 h-full border-none">
              <div className="w-14 h-14 rounded-2xl bg-[#00e676]/20 flex items-center justify-center mb-6">
                <MessageSquare className="w-7 h-7 text-[#00e676]" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Direct WhatsApp</h3>
              <p className="text-white/60 mb-6 text-sm">The fastest way to reach me for urgent citizen safety matters.</p>
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00e676]/15 border border-[#00e676]/30 text-[#00e676] font-semibold text-sm">Join WhatsApp Channel →</div>
            </div>
          </a>

          <div className="glass-card rounded-3xl p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-[#f0b429]/10 flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6 text-[#f0b429]" />
              </div>
              <div>
                <h4 className="font-bold text-white">Operating Hours</h4>
                <p className="text-white/50 text-sm">Priority given to emergencies</p>
              </div>
            </div>
            <div className="space-y-2 border-t border-white/10 pt-4">
              <div className="flex justify-between text-sm">
                <span className="text-white/60">Urgent Safety Issues</span>
                <span className="text-[#00e676] font-medium">24/7</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/60">General Inquiries</span>
                <span className="text-white/90 font-medium">9 AM - 6 PM (PKT)</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Form Column */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-3"
        >
          <div className="glass-card rounded-3xl p-8 md:p-10 h-full relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#10b981]/10 blur-[100px] pointer-events-none" />
            
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <Mail className="w-6 h-6 text-[#10b981]" /> Send a Secure Message
            </h2>

            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-64 flex flex-col items-center justify-center text-center"
              >
                <div className="w-16 h-16 rounded-full bg-[#00e676]/20 flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8 text-[#00e676]" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Message Sent Securely</h3>
                <p className="text-white/60">Thank you for reaching out. I will respond to your provided email address shortly.</p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="mt-6 text-sm text-[#f0b429] hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/70 pl-1">Full Name</label>
                    <input 
                      required
                      type="text" 
                      value={formState.name}
                      onChange={e => setFormState({...formState, name: e.target.value})}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#f0b429]/50 focus:ring-1 focus:ring-[#f0b429]/50 transition-all"
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/70 pl-1">Email Address</label>
                    <input 
                      required
                      type="email" 
                      value={formState.email}
                      onChange={e => setFormState({...formState, email: e.target.value})}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#f0b429]/50 focus:ring-1 focus:ring-[#f0b429]/50 transition-all"
                      placeholder="secure@example.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/70 pl-1">Message</label>
                  <textarea 
                    required
                    rows={5}
                    value={formState.message}
                    onChange={e => setFormState({...formState, message: e.target.value})}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#f0b429]/50 focus:ring-1 focus:ring-[#f0b429]/50 transition-all resize-none"
                    placeholder="Describe your situation or inquiry securely..."
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full py-4 rounded-xl gradient-bg text-white font-bold flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(123,47,252,0.4)] transition-all group"
                >
                  Transmit Encrypted Message <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

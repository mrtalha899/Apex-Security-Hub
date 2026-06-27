import { useState } from "react";
import { MessageSquare, Clock, Send, CheckCircle2, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    try {
      const res = await fetch(`${BASE}/api/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });
      const data = await res.json() as { success: boolean; error?: string };
      if (data.success) {
        setIsSubmitted(true);
      } else {
        setError(data.error ?? "Something went wrong.");
      }
    } catch {
      setError("Failed to send. Please try again.");
    } finally {
      setIsLoading(false);
    }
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
            <div className="absolute inset-0 bg-gradient-to-br from-[#67e8f9] to-[#0c1929] opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="glass-card bg-[#030a0f]/95 rounded-3xl p-8 relative z-10 h-full border-none">
              <div className="w-14 h-14 rounded-2xl bg-[#67e8f9]/20 flex items-center justify-center mb-6">
                <MessageSquare className="w-7 h-7 text-[#67e8f9]" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">WhatsApp Channel</h3>
              <p className="text-white/60 mb-6 text-sm">Follow the channel for urgent citizen safety updates and announcements.</p>
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#67e8f9]/15 border border-[#67e8f9]/30 text-[#67e8f9] font-semibold text-sm">Join Channel →</div>
            </div>
          </a>

          <div className="glass-card rounded-3xl p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-[#22d3ee]/10 flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6 text-[#22d3ee]" />
              </div>
              <div>
                <h4 className="font-bold text-white">Operating Hours</h4>
                <p className="text-white/50 text-sm">Priority given to emergencies</p>
              </div>
            </div>
            <div className="space-y-2 border-t border-white/10 pt-4">
              <div className="flex justify-between text-sm">
                <span className="text-white/60">Urgent Safety Issues</span>
                <span className="text-[#67e8f9] font-medium">24/7</span>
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
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#0ea5e9]/10 blur-[100px] pointer-events-none" />
            
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <MessageCircle className="w-6 h-6 text-[#0ea5e9]" /> Send a Message
            </h2>

            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-64 flex flex-col items-center justify-center text-center"
              >
                <div className="w-16 h-16 rounded-full bg-[#67e8f9]/20 flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8 text-[#67e8f9]" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Message Received!</h3>
                <p className="text-white/60">Thank you for reaching out. Your message has been delivered.</p>
                <button 
                  onClick={() => { setIsSubmitted(false); setFormState({ name: "", message: "" }); }}
                  className="mt-6 text-sm text-[#22d3ee] hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/70 pl-1">Your Name</label>
                  <input 
                    required
                    type="text" 
                    value={formState.name}
                    onChange={e => setFormState({...formState, name: e.target.value})}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#22d3ee]/50 focus:ring-1 focus:ring-[#22d3ee]/50 transition-all"
                    placeholder="Your name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/70 pl-1">Message / Feedback</label>
                  <textarea 
                    required
                    rows={6}
                    value={formState.message}
                    onChange={e => setFormState({...formState, message: e.target.value})}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#22d3ee]/50 focus:ring-1 focus:ring-[#22d3ee]/50 transition-all resize-none"
                    placeholder="Write your message, feedback, or inquiry here..."
                  />
                </div>
                {error && <p className="text-[#ff1744] text-sm">{error}</p>}
                <button 
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 rounded-xl apple-gradient text-white font-bold flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(14,165,233,0.4)] transition-all group disabled:opacity-60"
                >
                  {isLoading ? "Sending..." : <><Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /> Send Message</>}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

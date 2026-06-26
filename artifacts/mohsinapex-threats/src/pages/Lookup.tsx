import { useState, useEffect } from "react";
import { useSearch } from "@workspace/api-client-react";
import { Search, Shield, Copy, CheckCircle2, AlertCircle, Phone, CreditCard, Activity } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Lookup() {
  const [tab, setTab] = useState<"phone" | "cnic">("phone");
  const [inputValue, setInputValue] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Parse query params on load
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qTab = params.get("tab");
    const phone = params.get("phone");
    const cnic = params.get("cnic");
    
    if (qTab === "cnic" || cnic) {
      setTab("cnic");
      if (cnic) {
        setInputValue(cnic);
        setIsSearching(true);
      }
    } else if (qTab === "phone" || phone) {
      setTab("phone");
      if (phone) {
        setInputValue(phone);
        setIsSearching(true);
      }
    }
  }, []);

  const searchParams = tab === "phone" ? { phone: inputValue } : { cnic: inputValue };
  
  const { data, isLoading, error, isFetching } = useSearch(
    searchParams,
    {
      query: {
        enabled: isSearching && inputValue.length > 0,
        retry: false,
        staleTime: 1000 * 60 * 5, // 5 mins
      }
    }
  );

  // Reset searching state if input changes so it doesn't auto-fetch on every keystroke
  useEffect(() => {
    setIsSearching(false);
  }, [inputValue, tab]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    setIsSearching(true);
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const activeLoading = isLoading || (isFetching && isSearching);

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4"
      >
        <div>
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
            <Search className="w-8 h-8 text-[#00d4ff]" /> Intelligence Lookup
          </h1>
          <p className="text-white/60">Secure database verification via licensed intelligence APIs.</p>
        </div>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-[#00d4ff]/30 shadow-[0_0_15px_rgba(0,212,255,0.15)] self-start md:self-auto">
          <Shield className="w-4 h-4 text-[#00d4ff]" />
          <span className="text-xs font-bold text-white tracking-wide">PRO ACCESS ACTIVE</span>
        </div>
      </motion.div>

      {/* Main Tool Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="glass-card rounded-3xl p-6 md:p-8 mb-8 relative overflow-hidden"
      >
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#7b2ffc]/10 rounded-full blur-[80px] pointer-events-none" />
        
        {/* Tabs */}
        <div className="flex p-1 bg-black/40 rounded-xl mb-8 relative z-10 w-full md:w-max border border-white/5">
          <button
            onClick={() => { setTab("phone"); setInputValue(""); }}
            className={`flex-1 md:w-40 py-3 rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
              tab === "phone" ? "bg-white/10 text-white shadow-lg border border-white/10" : "text-white/50 hover:text-white"
            }`}
          >
            <Phone className="w-4 h-4" /> Phone
          </button>
          <button
            onClick={() => { setTab("cnic"); setInputValue(""); }}
            className={`flex-1 md:w-40 py-3 rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
              tab === "cnic" ? "bg-white/10 text-white shadow-lg border border-white/10" : "text-white/50 hover:text-white"
            }`}
          >
            <CreditCard className="w-4 h-4" /> CNIC
          </button>
        </div>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="relative z-10 mb-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#00d4ff]/20 flex items-center justify-center">
                <Search className="w-3 h-3 text-[#00d4ff]" />
              </div>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={tab === "phone" ? "e.g. 03001234567" : "e.g. 3520212345678 (no dashes)"}
                className="w-full bg-black/40 border border-white/10 rounded-xl py-4 pl-14 pr-4 text-lg text-white placeholder:text-white/30 focus:outline-none focus:border-[#00d4ff]/50 focus:ring-1 focus:ring-[#00d4ff]/50 transition-all font-mono tracking-wider"
              />
            </div>
            <button 
              type="submit"
              disabled={activeLoading || !inputValue.trim()}
              className="px-8 py-4 rounded-xl gradient-bg text-white font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_20px_rgba(0,212,255,0.4)] transition-all flex items-center justify-center gap-2 min-w-[160px]"
            >
              {activeLoading ? (
                <>
                  <Activity className="w-5 h-5 animate-spin" /> Processing...
                </>
              ) : (
                "Run Secure Query"
              )}
            </button>
          </div>
          <p className="text-xs text-white/40 mt-3 flex items-center gap-1">
            <Shield className="w-3 h-3" /> Queries are end-to-end encrypted and not logged.
          </p>
        </form>
      </motion.div>

      {/* Results Section */}
      <AnimatePresence mode="wait">
        {activeLoading && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="flex flex-col items-center justify-center py-12 glass-card rounded-3xl border-dashed"
          >
            <div className="w-16 h-16 relative mb-6">
              <div className="absolute inset-0 border-t-2 border-[#00d4ff] rounded-full animate-spin"></div>
              <div className="absolute inset-2 border-r-2 border-[#7b2ffc] rounded-full animate-spin direction-reverse"></div>
              <Shield className="absolute inset-0 m-auto w-6 h-6 text-white/50" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Interfacing with secure database</h3>
            <p className="text-white/50 text-sm animate-pulse">Running advanced algorithms...</p>
          </motion.div>
        )}

        {error && !activeLoading && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card rounded-2xl p-6 border-[#ff1744]/30 bg-[#ff1744]/5 flex items-start gap-4"
          >
            <div className="p-2 rounded-full bg-[#ff1744]/20">
              <AlertCircle className="w-6 h-6 text-[#ff1744]" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-1">Query Failed</h3>
              <p className="text-[#ff1744]/80">
                {(error as any)?.error || "Unable to retrieve data. The number might be unregistered or recently ported."}
              </p>
            </div>
          </motion.div>
        )}

        {data && !activeLoading && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6 text-[#00e676]" /> 
                Record Verified
              </h2>
              {data.type === "cnic" && data.total && (
                <div className="px-4 py-1.5 rounded-full bg-[#7b2ffc]/20 border border-[#7b2ffc]/40 text-[#00d4ff] font-bold text-sm">
                  {data.total} SIMs Found
                </div>
              )}
            </div>

            {/* If Single Record (Phone) */}
            {data.type === "phone" && !Array.isArray(data.data) && (
              <div className="relative p-[1px] rounded-3xl gradient-border-animated">
                <div className="glass-card bg-[#0a0e1a]/90 rounded-3xl p-6 md:p-8 w-full border-none">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      { label: "Full Name", value: data.data.Name, id: "name" },
                      { label: "CNIC Number", value: data.data.CNIC || "N/A", id: "cnic" },
                      { label: "Mobile Network", value: data.data.Mobile, id: "mobile" },
                      { label: "Registered Address", value: data.data.ADDRESS, id: "address", full: true },
                    ].map((field) => (
                      <div key={field.id} className={`bg-white/5 border border-white/5 rounded-xl p-4 flex flex-col justify-center relative group ${field.full ? 'md:col-span-2' : ''}`}>
                        <span className="text-[10px] uppercase font-bold text-[#00d4ff] tracking-widest mb-1">{field.label}</span>
                        <span className="text-lg text-white font-mono">{field.value}</span>
                        
                        <button 
                          onClick={() => copyToClipboard(field.value, field.id)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-white/10 text-white/50 hover:text-white hover:bg-white/20 transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
                        >
                          {copiedId === field.id ? <CheckCircle2 className="w-4 h-4 text-[#00e676]" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* If Multiple Records (CNIC) */}
            {data.type === "cnic" && Array.isArray(data.data) && (
              <div className="grid grid-cols-1 gap-4">
                {data.data.map((record, index) => (
                  <div key={index} className="glass-card rounded-2xl p-5 border-l-4 border-l-[#00d4ff] hover:border-l-[#7b2ffc] transition-colors">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="flex flex-col">
                        <span className="text-[10px] uppercase font-bold text-white/40 tracking-widest mb-1">Name</span>
                        <span className="text-white font-medium">{record.Name}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] uppercase font-bold text-white/40 tracking-widest mb-1">Mobile</span>
                        <span className="text-white font-mono flex items-center gap-2">
                          {record.Mobile}
                          <button onClick={() => copyToClipboard(record.Mobile, `mob-${index}`)} className="text-white/30 hover:text-[#00d4ff]">
                            {copiedId === `mob-${index}` ? <CheckCircle2 className="w-3 h-3 text-[#00e676]" /> : <Copy className="w-3 h-3" />}
                          </button>
                        </span>
                      </div>
                      <div className="flex flex-col sm:col-span-3">
                        <span className="text-[10px] uppercase font-bold text-white/40 tracking-widest mb-1">Address</span>
                        <span className="text-white/80 text-sm">{record.ADDRESS}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

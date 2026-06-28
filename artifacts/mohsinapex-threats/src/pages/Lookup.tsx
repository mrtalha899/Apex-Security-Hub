import { useState, useEffect } from "react";
import { useSearch } from "@workspace/api-client-react";
import type { ErrorType, ErrorResponse } from "@workspace/api-client-react";
import { Search, Shield, Copy, CheckCircle2, AlertCircle, Phone, CreditCard, Activity, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type SearchError = ErrorType<ErrorResponse>;

function getErrorMessage(error: SearchError): { title: string; message: string; color: string } {
  const status = error?.status;
  const apiMsg = (error?.data as { error?: string } | null)?.error;

  if (status === 400) {
    return {
      title: "Invalid Format",
      message: apiMsg ?? "Invalid format – please check your input.",
      color: "#ff1744",
    };
  }
  if (status === 403) {
    return {
      title: "Restricted",
      message: apiMsg ?? "This number is restricted.",
      color: "#7c3aed",
    };
  }
  if (status === 404) {
    return {
      title: "Record Not Available",
      message: apiMsg ?? "No data found for this entry. Our database covers SIM registrations and CNICs up to 2022. Numbers registered after 2022 or completely inactive SIMs may not appear in results.",
      color: "#ff9800",
    };
  }
  if (status === 502) {
    return {
      title: "Service Unavailable",
      message: apiMsg ?? "Service temporarily unavailable. Please try again later.",
      color: "#6d28d9",
    };
  }
  return {
    title: "Query Failed",
    message: apiMsg ?? "Unable to retrieve data. Please try again.",
    color: "#ff1744",
  };
}

export default function Lookup() {
  const [tab, setTab] = useState<"phone" | "cnic">("phone");
  const [inputValue, setInputValue] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qTab = params.get("tab");
    const phone = params.get("phone");
    const cnic = params.get("cnic");

    if (qTab === "cnic" || cnic) {
      setTab("cnic");
      if (cnic) { setInputValue(cnic); setIsSearching(true); }
    } else if (qTab === "phone" || phone) {
      setTab("phone");
      if (phone) { setInputValue(phone); setIsSearching(true); }
    }
  }, []);

  const searchParams = tab === "phone" ? { phone: inputValue } : { cnic: inputValue };

  const { data, isLoading, error, isFetching } = useSearch(
    searchParams,
    {
      query: {
        enabled: isSearching && inputValue.trim().length > 0,
        retry: false,
        staleTime: 1000 * 60 * 5,
      }
    }
  );

  useEffect(() => {
    setIsSearching(false);
  }, [inputValue, tab]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    setIsSearching(true);
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text).catch(() => {
      const el = document.createElement("textarea");
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    });
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const activeLoading = isLoading || (isFetching && isSearching);
  const typedError = error as SearchError | null;

  return (
    <div className="container mx-auto px-3 sm:px-4 py-6 sm:py-8 max-w-4xl w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3"
      >
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2 flex items-center gap-3">
            <Search className="w-7 h-7 sm:w-8 sm:h-8 text-[#7c3aed] shrink-0" />
            Intelligence Lookup
          </h1>
          <p className="text-white/60 text-sm sm:text-base">Secure database verification via licensed intelligence APIs.</p>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full glass-card border-[#7c3aed]/30 shadow-[0_0_15px_rgba(124,58,237,0.15)] self-start">
          <Shield className="w-4 h-4 text-[#7c3aed] shrink-0" />
          <span className="text-xs font-bold text-white tracking-wide whitespace-nowrap">PRO ACCESS ACTIVE</span>
        </div>
      </motion.div>

      {/* Main Tool Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 mb-6 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#6d28d9]/10 rounded-full blur-[80px] pointer-events-none" />

        {/* Tabs */}
        <div className="flex p-1 bg-black/40 rounded-xl mb-6 relative z-10 border border-white/5 w-full">
          <button
            onClick={() => { setTab("phone"); setInputValue(""); }}
            className={`flex-1 py-3 rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-2 min-h-[44px] ${
              tab === "phone" ? "bg-white/10 text-white shadow-lg border border-white/10" : "text-white/50 hover:text-white"
            }`}
          >
            <Phone className="w-4 h-4 shrink-0" /> Phone
          </button>
          <button
            onClick={() => { setTab("cnic"); setInputValue(""); }}
            className={`flex-1 py-3 rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-2 min-h-[44px] ${
              tab === "cnic" ? "bg-white/10 text-white shadow-lg border border-white/10" : "text-white/50 hover:text-white"
            }`}
          >
            <CreditCard className="w-4 h-4 shrink-0" /> CNIC
          </button>
        </div>

        {/* Format hint */}
        <div className="flex items-start gap-2 mb-4 px-1 text-xs text-white/40">
          <Info className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#7c3aed]/60" />
          {tab === "phone"
            ? "Accepted: 03XXXXXXXXX (11 digits), 3XXXXXXXXX (10 digits), or 92XXXXXXXXXX (12 digits)"
            : "Accepted: 13 consecutive digits, no dashes (e.g. 3520212345678)"}
        </div>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="relative z-10 mb-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#7c3aed]/20 flex items-center justify-center pointer-events-none">
                <Search className="w-3 h-3 text-[#7c3aed]" />
              </div>
              <input
                type={tab === "phone" ? "tel" : "text"}
                inputMode={tab === "phone" ? "tel" : "numeric"}
                pattern={tab === "phone" ? "[0-9]*" : "[0-9]{13}"}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value.replace(/[^0-9]/g, ""))}
                placeholder={tab === "phone" ? "03001234567" : "3520212345678"}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                className="w-full bg-black/40 border border-white/10 rounded-xl py-4 pl-14 pr-4 text-white placeholder:text-white/30 focus:outline-none focus:border-[#7c3aed]/50 focus:ring-1 focus:ring-[#7c3aed]/50 transition-all font-mono tracking-wider text-base"
              />
            </div>
            <button
              type="submit"
              disabled={activeLoading || !inputValue.trim()}
              className="px-6 py-4 rounded-xl apple-gradient text-white font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_20px_rgba(124,58,237,0.4)] active:scale-95 transition-all flex items-center justify-center gap-2 min-h-[56px] sm:min-w-[160px] text-base"
            >
              {activeLoading ? (
                <>
                  <Activity className="w-5 h-5 animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                "Run Secure Query"
              )}
            </button>
          </div>
          <p className="text-xs text-white/40 mt-3 flex items-center gap-1">
            <Shield className="w-3 h-3 shrink-0" /> Queries are end-to-end encrypted and not logged.
          </p>
        </form>
      </motion.div>

      {/* Results Section */}
      <AnimatePresence mode="wait">
        {/* Loading */}
        {activeLoading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="flex flex-col items-center justify-center py-12 glass-card rounded-2xl sm:rounded-3xl"
          >
            <div className="w-16 h-16 relative mb-6">
              <div className="absolute inset-0 border-t-2 border-[#7c3aed] rounded-full animate-spin" />
              <div className="absolute inset-2 border-r-2 border-[#6d28d9] rounded-full animate-spin direction-reverse" />
              <Shield className="absolute inset-0 m-auto w-6 h-6 text-white/50" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-2">Interfacing with secure database</h3>
            <p className="text-white/50 text-sm animate-pulse text-center px-4">Processing secure request...</p>
          </motion.div>
        )}

        {/* Error */}
        {typedError && !activeLoading && (() => {
          const { title, message, color } = getErrorMessage(typedError);
          return (
            <motion.div
              key="error"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card rounded-2xl p-5 sm:p-6 flex items-start gap-4"
              style={{ borderColor: `${color}40`, backgroundColor: `${color}08` }}
            >
              <div className="p-2 rounded-full shrink-0" style={{ backgroundColor: `${color}20` }}>
                <AlertCircle className="w-5 h-5 sm:w-6 sm:h-6" style={{ color }} />
              </div>
              <div className="min-w-0">
                <h3 className="text-base sm:text-lg font-bold text-white mb-1">{title}</h3>
                <p className="text-sm sm:text-base" style={{ color: `${color}cc` }}>{message}</p>
              </div>
            </motion.div>
          );
        })()}

        {/* Success */}
        {data && !activeLoading && (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-[#a78bfa] shrink-0" />
                Record Verified
              </h2>
              {data.type === "cnic" && data.total && (
                <div className="px-4 py-1.5 rounded-full bg-[#6d28d9]/20 border border-[#6d28d9]/40 text-[#7c3aed] font-bold text-sm">
                  {data.total} SIM{data.total > 1 ? "s" : ""} Found
                </div>
              )}
            </div>

            {/* Phone result — single record */}
            {data.type === "phone" && !Array.isArray(data.data) && (
              (!data.data.Name?.trim() && !data.data.ADDRESS?.trim()) ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="rounded-2xl sm:rounded-3xl p-6 sm:p-10 border border-[#7c3aed]/25 bg-[#0d0a1a]/95 flex flex-col items-center text-center gap-5"
                >
                  <div className="w-16 h-16 rounded-full bg-[#7c3aed]/15 border border-[#7c3aed]/30 flex items-center justify-center">
                    <Info className="w-8 h-8 text-[#a78bfa]" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-xl mb-2">Record Not in Current Database</h3>
                    <p className="text-white/65 text-sm leading-relaxed max-w-sm">
                      This SIM or CNIC appears to be registered after 2022. Our database currently holds verified Pakistani records through <span className="text-[#a78bfa] font-semibold">2022 only</span> — newer registrations have not yet been indexed.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#7c3aed]/10 border border-[#7c3aed]/25 text-[#a78bfa] text-xs font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#a78bfa] animate-pulse" />
                    Database coverage: up to 2022
                  </div>
                  <a
                    href="https://whatsapp.com/channel/0029VbD7VcTKbYMDv9CGcB1E"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#25d366]/10 border border-[#25d366]/30 text-[#25d366] font-semibold text-sm hover:bg-[#25d366]/20 hover:border-[#25d366]/50 active:scale-95 transition-all"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#25d366] shrink-0">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.405-.883-.733-1.48-1.64-1.653-1.937-.173-.298-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                    </svg>
                    Contact Admin for Post-2022 Records
                  </a>
                </motion.div>
              ) : (
                <div className="relative p-[1px] rounded-2xl sm:rounded-3xl gradient-border-animated">
                  <div className="rounded-2xl sm:rounded-3xl p-5 sm:p-8 w-full bg-[#0d0a1a]">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { label: "Full Name",          value: data.data.Name,            id: "name" },
                        { label: "CNIC Number",         value: data.data.CNIC ?? "N/A",   id: "cnic-val" },
                        { label: "Mobile Number",       value: data.data.Mobile,          id: "mobile" },
                        { label: "Registered Address",  value: data.data.ADDRESS,         id: "address", full: true },
                      ].map((field, fi) => (
                        <motion.div
                          key={field.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: fi * 0.07, duration: 0.3 }}
                          className={`bg-white/[0.07] border border-white/10 rounded-xl p-4 flex flex-col relative ${field.full ? "sm:col-span-2" : ""}`}
                        >
                          <span className="text-[10px] uppercase font-bold text-[#a78bfa]/80 tracking-widest mb-1.5">{field.label}</span>
                          <div className="flex items-center justify-between gap-2 min-w-0">
                            <span className="text-base sm:text-lg text-white font-mono break-all leading-tight pr-2">{field.value}</span>
                            <button
                              onClick={() => copyToClipboard(String(field.value), field.id)}
                              className="shrink-0 p-2 rounded-lg bg-white/10 border border-white/10 text-white/70 hover:text-white hover:bg-[#7c3aed]/30 hover:border-[#7c3aed]/40 active:scale-90 transition-all min-w-[36px] min-h-[36px] flex items-center justify-center"
                              title="Copy to clipboard"
                            >
                              {copiedId === field.id
                                ? <CheckCircle2 className="w-4 h-4 text-[#a78bfa]" />
                                : <Copy className="w-4 h-4" />}
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              )
            )}

            {/* CNIC result — multiple records */}
            {data.type === "cnic" && Array.isArray(data.data) && (
              <div className="space-y-3">
                {data.data.map((record, index) => (
                  <div key={index} className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-5 border-l-4 border-l-[#7c3aed] hover:border-l-[#6d28d9] transition-colors">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="flex flex-col">
                        <span className="text-[10px] uppercase font-bold text-white/40 tracking-widest mb-1">Name</span>
                        <span className="text-white font-medium text-sm sm:text-base">{record.Name}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] uppercase font-bold text-white/40 tracking-widest mb-1">Mobile</span>
                        <span className="text-white font-mono text-sm sm:text-base flex items-center gap-2 flex-wrap">
                          {record.Mobile}
                          <button
                            onClick={() => copyToClipboard(record.Mobile, `mob-${index}`)}
                            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 active:bg-white/30 text-white/50 hover:text-white transition-all min-w-[30px] min-h-[30px] flex items-center justify-center"
                            title="Copy mobile"
                          >
                            {copiedId === `mob-${index}`
                              ? <CheckCircle2 className="w-3 h-3 text-[#a78bfa]" />
                              : <Copy className="w-3 h-3" />}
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

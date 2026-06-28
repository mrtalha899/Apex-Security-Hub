import { HelpCircle, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQ() {
  const faqs = [
    {
      q: "What formats are accepted for search?",
      a: "For phone numbers: Use formats like 03XXXXXXXXX (11 digits), 3XXXXXXXXX (10 digits), or 92XXXXXXXXXX (12 digits). For CNIC: Enter exactly 13 digits without any dashes."
    },
    {
      q: "Why is data for some numbers not found?",
      a: "Our intelligence sources primarily cover registrations up to 2022. Very recent SIM registrations, completely inactive SIMs, or unverified numbers may not appear in the results."
    },
    {
      q: "How does this service work?",
      a: "MohsinApex-Threats connects to paid, secure, licensed intelligence data sources via API to retrieve records. We do not use illegal access methods or scrape data."
    },
    {
      q: "Are my queries logged or monitored?",
      a: "No. Privacy is our core principle. Your search queries are end-to-end encrypted, processed in memory, and never stored in our databases."
    },
    {
      q: "What does 'Premium Access' mean?",
      a: "Unlike free generic tools that rely on outdated leaked databases, our service utilizes premium licensed APIs that require continuous funding, ensuring higher accuracy and reliability."
    },
    {
      q: "Is using this platform legal?",
      a: "Yes. The platform is designed for legitimate verification purposes only—such as confirming business contacts or identifying sources of harassment. Misuse for malicious intent is strictly prohibited."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="w-16 h-16 rounded-2xl bg-[#7c3aed]/10 flex items-center justify-center mx-auto mb-6 border border-[#7c3aed]/30 shadow-[0_0_20px_rgba(124,58,237,0.2)]">
          <HelpCircle className="w-8 h-8 text-[#7c3aed]" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">Frequently Asked Questions</h1>
        <p className="text-white/60">Everything you need to know about the platform and how it works.</p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="glass-card rounded-3xl p-6 md:p-8"
      >
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-b border-white/10 last:border-0">
              <AccordionTrigger className="text-left text-lg font-medium text-white/90 hover:text-white py-6 hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-white/60 leading-relaxed pb-6 text-base">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-12 text-center"
      >
        <div className="inline-flex flex-col items-center p-6 glass-card rounded-2xl border-[#6d28d9]/30">
          <MessageSquare className="w-8 h-8 text-[#6d28d9] mb-3" />
          <h3 className="text-lg font-bold text-white mb-2">Still have questions?</h3>
          <p className="text-white/50 text-sm mb-4">I'm available to help with specific inquiries.</p>
          <a 
            href="https://whatsapp.com/channel/0029VbD7VcTKbYMDv9CGcB1E" 
            target="_blank" 
            rel="noreferrer"
            className="px-6 py-2 rounded-xl apple-gradient text-white font-medium text-sm transition-all hover:scale-105"
          >
            Ask on WhatsApp
          </a>
        </div>
      </motion.div>
    </div>
  );
}

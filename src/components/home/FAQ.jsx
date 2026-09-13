import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const FAQ = () => {
  const faqs = [
    { q: "How does the subscription work?", a: "You pay a single monthly fee to access all premium AI models." },
    { q: "Can I cancel anytime?", a: "Yes, you can cancel your subscription at any time with no hidden fees." },
    { q: "Do you offer API access?", a: "API access is available on the Pro and Enterprise plans." },
    { q: "Is there a free trial?", a: "Yes, we offer a 7-day free trial on all paid plans." },
    { q: "Which AI models are included?", a: "We include ChatGPT, Claude, Gemini, Grok, DeepSeek, Midjourney, and 25+ more." }
  ];
  const [open, setOpen] = useState(null);
  return (
    <section className="mx-auto max-w-3xl px-6">
      <h2 className="mb-12 text-center text-4xl font-bold dark:text-white lg:text-5xl">Frequently Asked Questions</h2>
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
            <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between p-6 text-left font-semibold dark:text-white">
              {faq.q}
              <ChevronDown className={`transition-transform duration-300 ${open === i ? "rotate-180 text-red-500" : ""}`} />
            </button>
            <AnimatePresence>
              {open === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden px-6 pb-6 text-zinc-600 dark:text-zinc-400">{faq.a}</motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
};
export default FAQ;
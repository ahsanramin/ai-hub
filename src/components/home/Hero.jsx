import { motion } from "framer-motion";
import { toast } from "react-toastify";

const Hero = () => (
  <section className="relative flex min-h-[85vh] items-center overflow-hidden pt-12">
    <div className="absolute inset-0 -z-10 bg-gradient-to-br from-red-50 via-white to-orange-50 dark:from-zinc-950 dark:via-zinc-950 dark:to-red-950/20" />
    <div className="absolute right-20 top-20 h-72 w-72 rounded-full bg-red-500/20 blur-3xl" />
    <div className="absolute bottom-20 left-20 h-72 w-72 rounded-full bg-orange-500/20 blur-3xl" />
    <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2">
      <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} className="space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm font-medium text-red-600 dark:text-red-400">✨ Frontier AI Models</div>
        <h1 className="text-5xl font-bold leading-tight tracking-tighter text-zinc-900 lg:text-6xl xl:text-7xl dark:text-white">
          One Subscription.<br />
          <span className="bg-gradient-to-r from-red-500 via-orange-500 to-amber-500 bg-clip-text text-transparent">All the AIs You Need</span>
        </h1>
        <p className="max-w-lg text-lg text-zinc-600 dark:text-zinc-400">Experience the full spectrum of frontier intelligence — all the most advanced AI models, unified under a single, powerful subscription.</p>
        <div className="flex flex-wrap gap-4 pt-4">
          <button onClick={() => toast.success("Unlimited access unlocked! 🚀")}
            className="group flex items-center gap-3 rounded-2xl bg-gradient-to-r from-red-600 to-red-500 px-8 py-4 text-lg font-semibold text-white shadow-xl shadow-red-500/30 transition hover:shadow-red-500/50 hover:scale-105">
            Get Unlimited Access <span className="transition group-hover:translate-x-1">→</span>
          </button>
          <button onClick={() => toast.info("Demo coming soon! 🎬")}
            className="rounded-2xl border-2 border-zinc-300 px-8 py-4 text-lg font-semibold text-zinc-700 transition hover:border-red-500 hover:text-red-500 dark:border-zinc-700 dark:text-zinc-300">
            Watch Demo
          </button>
        </div>
        <div className="flex flex-wrap gap-6 pt-6 text-sm text-zinc-600 dark:text-zinc-400">
          <div>✓ 30+ Frontier Models</div><div>✓ No Usage Limits</div><div>✓ Cancel Anytime</div>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9 }} className="relative flex justify-center lg:justify-end">
        <div className="relative">
          <img className="relative h-[480px] w-auto rounded-3xl object-contain drop-shadow-2xl"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSl-_PZXccpvh-E8J0ojWuUTWui9w9NVRmO3H2CEqPVwA&s=10" alt="AI Models" />
          <div className="absolute -bottom-4 -left-4 rounded-2xl bg-white p-4 shadow-2xl dark:bg-zinc-900">
            <div className="text-xs text-zinc-500">Active Models</div>
            <div className="text-2xl font-bold text-red-500">30+</div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);
export default Hero;
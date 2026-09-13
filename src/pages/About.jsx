import { motion } from "framer-motion";
const About = () => (
  <div className="mx-auto max-w-7xl px-6 py-24">
    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8 text-5xl font-bold dark:text-white">About AI Hub</motion.h1>
    <p className="max-w-3xl text-xl text-zinc-600 dark:text-zinc-400">
      We are on a mission to democratize access to artificial intelligence. By unifying the world's most powerful AI models under a single subscription, we empower creators, developers, and businesses to achieve more.
    </p>
    <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
      <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800" alt="AI" className="rounded-3xl shadow-xl" />
      <div className="flex flex-col justify-center space-y-6">
        <h2 className="text-3xl font-bold dark:text-white">Our Vision</h2>
        <p className="text-zinc-600 dark:text-zinc-400">To create a seamless interface for all intelligence, making advanced AI accessible to everyone, everywhere.</p>
        <div className="grid grid-cols-2 gap-4 pt-4">
          <div className="rounded-2xl bg-red-50 p-4 dark:bg-red-950/20"><div className="text-3xl font-bold text-red-500">30+</div><div className="text-sm text-zinc-600 dark:text-zinc-400">AI Models</div></div>
          <div className="rounded-2xl bg-red-50 p-4 dark:bg-red-950/20"><div className="text-3xl font-bold text-red-500">10K+</div><div className="text-sm text-zinc-600 dark:text-zinc-400">Happy Users</div></div>
        </div>
      </div>
    </div>
  </div>
);
export default About;
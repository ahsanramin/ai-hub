import { motion } from "framer-motion";
const Stats = () => (
  <section className="bg-gradient-to-r from-red-600 to-red-500 py-20 text-white">
    <div className="mx-auto max-w-7xl px-6">
      <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
        {[
          { value: "30+", label: "AI Models" }, { value: "10K+", label: "Active Users" },
          { value: "99.9%", label: "Uptime" }, { value: "24/7", label: "Support" }
        ].map((stat, i) => (
          <motion.div key={i} initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
            <div className="text-4xl font-bold lg:text-5xl">{stat.value}</div>
            <div className="mt-2 text-red-100">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
export default Stats;
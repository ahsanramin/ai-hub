const TrustSection = () => (
  <section className="bg-zinc-50 py-24 dark:bg-zinc-900/50">
    <div className="mx-auto max-w-7xl px-6">
      <h2 className="mb-16 text-center text-4xl font-bold dark:text-white lg:text-5xl">Why Clients Trust Us</h2>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {[
          { title: "Enterprise Security", desc: "Bank-level encryption for all your data. SOC 2 Type II compliant." },
          { title: "99.9% Uptime SLA", desc: "Reliable access whenever you need it with guaranteed uptime." },
          { title: "24/7 Expert Support", desc: "Real humans ready to help you succeed at any hour." }
        ].map((item, i) => (
          <div key={i} className="rounded-3xl bg-white p-8 shadow-sm transition hover:shadow-lg dark:bg-zinc-900">
            <h3 className="mb-4 text-2xl font-bold dark:text-white">{item.title}</h3>
            <p className="text-zinc-600 dark:text-zinc-400">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
export default TrustSection;
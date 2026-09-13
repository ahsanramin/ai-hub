const HowItWorks = () => (
  <section className="mx-auto max-w-7xl px-6">
    <div className="mb-16 text-center">
      <h2 className="text-4xl font-bold dark:text-white lg:text-5xl">How It Works</h2>
      <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">Get started in three simple steps</p>
    </div>
    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
      {[
        { step: "01", title: "Create an Account", desc: "Sign up in seconds with no credit card required." },
        { step: "02", title: "Choose Your Plan", desc: "Select the subscription tier that fits your needs." },
        { step: "03", title: "Access All AI Models", desc: "Instantly unlock the world's most powerful AI tools." }
      ].map((s, i) => (
        <div key={i} className="relative rounded-3xl border border-zinc-200 p-8 text-center dark:border-zinc-800">
          <div className="absolute -top-6 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-red-600 text-xl font-bold text-white shadow-lg shadow-red-500/40">{s.step}</div>
          <h3 className="mt-6 mb-4 text-2xl font-bold dark:text-white">{s.title}</h3>
          <p className="text-zinc-600 dark:text-zinc-400">{s.desc}</p>
        </div>
      ))}
    </div>
  </section>
);
export default HowItWorks;
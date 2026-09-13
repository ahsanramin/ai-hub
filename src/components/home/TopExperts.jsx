const TopExperts = () => (
  <section className="mx-auto max-w-7xl px-6 text-center">
    <h2 className="mb-12 text-4xl font-bold dark:text-white lg:text-5xl">Meet Our Top Experts</h2>
    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
      {[
        { name: "Dr. Sarah Chen", role: "AI Research Lead", img: "https://i.pravatar.cc/300?img=32" },
        { name: "Marcus Johnson", role: "ML Engineer", img: "https://i.pravatar.cc/300?img=12" },
        { name: "Elena Rodriguez", role: "Data Scientist", img: "https://i.pravatar.cc/300?img=45" }
      ].map((expert, i) => (
        <div key={i} className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm transition hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
          <img src={expert.img} alt={expert.name} className="mx-auto mb-6 h-24 w-24 rounded-full object-cover ring-4 ring-red-500/20" />
          <h3 className="text-xl font-bold dark:text-white">{expert.name}</h3>
          <p className="font-medium text-red-500">{expert.role}</p>
        </div>
      ))}
    </div>
  </section>
);
export default TopExperts;
const Testimonials = () => (
  <section className="bg-zinc-50 py-24 dark:bg-zinc-900/50">
    <div className="mx-auto max-w-7xl px-6">
      <h2 className="mb-16 text-center text-4xl font-bold dark:text-white lg:text-5xl">What Our Clients Say</h2>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {[
          { name: "Sarah J.", role: "Content Creator", text: "AI Hub has completely transformed my workflow. Having access to ChatGPT, Claude, and Midjourney in one place is a game-changer." },
          { name: "David M.", role: "Software Engineer", text: "The API access and unified billing save my team hours every week. The best investment we've made this year." },
          { name: "Emily R.", role: "Marketing Director", text: "I love the seamless integration. The interface is beautiful, intuitive, and incredibly fast." }
        ].map((r, i) => (
          <div key={i} className="rounded-3xl bg-white p-8 shadow-sm dark:bg-zinc-900">
            <div className="mb-4 flex text-amber-500">★★★★★</div>
            <p className="mb-6 italic text-zinc-600 dark:text-zinc-400">"{r.text}"</p>
            <div className="font-bold dark:text-white">{r.name}</div>
            <div className="text-sm text-zinc-500">{r.role}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
export default Testimonials;
const MeetTheAdmin = () => (
  <section className="mx-auto max-w-7xl px-6 text-center">
    <h2 className="mb-12 text-4xl font-bold dark:text-white lg:text-5xl">Meet the Admin</h2>
    <div className="mx-auto max-w-md rounded-3xl border border-zinc-200 bg-white p-8 shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
      <img src="https://i.pravatar.cc/300?img=68" alt="Admin" className="mx-auto mb-6 h-32 w-32 rounded-full border-4 border-red-500 object-cover" />
      <h3 className="text-2xl font-bold dark:text-white">Alex Johnson</h3>
      <p className="mb-4 font-medium text-red-500">Founder & CEO</p>
      <p className="text-zinc-600 dark:text-zinc-400">"I built AI Hub to break down the barriers to artificial intelligence. My goal is to give everyone the tools they need to build the future."</p>
    </div>
  </section>
);
export default MeetTheAdmin;
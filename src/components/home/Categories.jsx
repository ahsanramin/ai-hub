const Categories = () => (
  <section className="mx-auto max-w-7xl px-6">
    <h2 className="mb-12 text-center text-4xl font-bold dark:text-white lg:text-5xl">Explore Categories</h2>
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {["Text Generation", "Image Creation", "Audio & Voice", "Video Editing", "Code Assistant", "Data Analysis", "Customer Support", "Translation"].map((cat, i) => (
        <div key={i} className="cursor-pointer rounded-2xl bg-zinc-100 p-6 text-center font-semibold text-zinc-800 transition hover:bg-red-500 hover:text-white dark:bg-zinc-900 dark:text-zinc-200">{cat}</div>
      ))}
    </div>
  </section>
);
export default Categories;
const BlogSection = () => (
  <section className="mx-auto max-w-7xl px-6">
    <h2 className="mb-12 text-center text-4xl font-bold dark:text-white lg:text-5xl">Latest Tips & Articles</h2>
    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
      {[
        { title: "The Future of AI", desc: "Exploring the latest trends.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeVCQP7yNSideMDJeltG5FO49gwS80QbUE5XxxCHqxbA&s=10?w=600" },
        { title: "Mastering ChatGPT", desc: "Tips for maximizing productivity.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTp7T-t16dWXvAdZZ-Xx-F54zKtAgxN3U2f8FQN-j08sA&s?w=600" },
        { title: "Understanding LLMs", desc: "A deep dive into how they work.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0zshLVcV2Nb9JPlxMLryRd9F_kCD3s9ojOJ0WG17uUQ&s=10?w=600" }
      ].map((post, i) => (
        <div key={i} className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
          <img src={post.img} alt={post.title} className="h-48 w-full object-cover" />
          <div className="p-6">
            <h3 className="mb-2 text-xl font-bold dark:text-white">{post.title}</h3>
            <p className="text-zinc-600 dark:text-zinc-400">{post.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);
export default BlogSection;
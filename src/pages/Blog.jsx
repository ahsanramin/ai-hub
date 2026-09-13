const Blog = () => {
  const posts = [
    { title: "The Future of AI in 2025", desc: "Exploring the latest trends in AI.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyRVzEqWttLr2b7nS9sDwXrljQoT7ChHcDcj-VpUnsGQ&s=10?w=600", cat: "Trends" },
    { title: "How to use ChatGPT effectively", desc: "Tips for maximizing AI productivity.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQljPEO_yDUbMpjmg0PWKKv-pH3fmUsWrbgoC4-sGYzdA&s=10?w=600", cat: "Guides" },
    { title: "Understanding Large Language Models", desc: "A deep dive into how LLMs work.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTu81bjsC8c5eGK3PTvagHk1FKhmQO14azmLC6ufNnvjg&s=10?w=600", cat: "Education" },
    { title: "AI for Content Creators", desc: "Scaling output using AI tools.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBm-iHJB_3rWZnYyCVWd7VWrJKg69ELzwEjAhD1Oo0iA&s=10?w=600", cat: "Creative" },
    { title: "Prompt Engineering 101", desc: "Master the art of AI prompts.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5HxbVh9Hr44NTq_TiXQBOuUl6y_6Q3OZSKK6uf59_Pw&s=10?w=600", cat: "Guides" },
    { title: "Ethics in AI Development", desc: "Building responsible AI.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiawTud2aWpT3mGosoSorxMUZSYjE8TxS00JJO4Y6Jfw&s=10?w=600", cat: "Ethics" },
  ];
  return (
    <div className="mx-auto max-w-7xl px-6 py-24">
      <h1 className="mb-4 text-center text-5xl font-bold dark:text-white">Latest Insights</h1>
      <p className="mb-12 text-center text-zinc-600 dark:text-zinc-400">Stay updated with AI trends</p>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, i) => (
          <article key={i} className="group overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition hover:shadow-xl hover:-translate-y-1 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="relative overflow-hidden">
              <img src={post.img} alt={post.title} className="h-48 w-full object-cover transition duration-500 group-hover:scale-110" />
              <span className="absolute left-4 top-4 rounded-full bg-red-500 px-3 py-1 text-xs font-bold text-white">{post.cat}</span>
            </div>
            <div className="p-6">
              <h3 className="mb-2 text-xl font-bold dark:text-white">{post.title}</h3>
              <p className="mb-4 text-zinc-600 dark:text-zinc-400">{post.desc}</p>
              <button className="font-semibold text-red-500 hover:underline">Read More →</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
export default Blog;
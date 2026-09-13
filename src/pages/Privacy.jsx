const Privacy = () => (
  <div className="mx-auto max-w-4xl px-6 py-24">
    <h1 className="mb-2 text-4xl font-bold dark:text-white">Privacy Policy</h1>
    <p className="mb-8 text-zinc-500">Last updated: {new Date().toLocaleDateString()}</p>
    {[
      { h: "1. Information We Collect", p: "We collect information you provide directly to us, such as when you create an account or contact us for support." },
      { h: "2. How We Use Your Information", p: "We use the information to provide, maintain, and improve our services, and to communicate with you." },
      { h: "3. Data Security", p: "We implement industry-standard security measures to protect your personal information." },
      { h: "4. Cookies", p: "We use cookies and similar tracking technologies to improve your experience." },
      { h: "5. Your Rights", p: "You have the right to access, update, or delete your personal information at any time." },
    ].map((s, i) => (
      <div key={i} className="mt-8">
        <h2 className="text-2xl font-bold dark:text-white">{s.h}</h2>
        <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">{s.p}</p>
      </div>
    ))}
  </div>
);
export default Privacy;
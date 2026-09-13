import { toast } from "react-toastify";
const CTA = () => (
  <section className="mx-auto max-w-7xl px-6">
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-red-600 to-red-500 px-8 py-20 text-center text-white shadow-2xl shadow-red-500/20">
      <div className="relative z-10">
        <h2 className="mb-6 text-4xl font-bold lg:text-5xl">Ready to Unlock the Power of AI?</h2>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-red-100">Join thousands of creators and developers using AI Hub to supercharge their workflow.</p>
        <button onClick={() => toast.success("Free trial started! 🎉")}
          className="rounded-2xl bg-white px-8 py-4 text-lg font-bold text-red-600 shadow-xl transition hover:scale-105 hover:bg-zinc-100">
          Get Started for Free
        </button>
      </div>
    </div>
  </section>
);
export default CTA;
import { toast } from "react-toastify";
const Pricing = () => (
  <section className="mx-auto max-w-7xl px-6">
    <div className="mb-16 text-center">
      <h2 className="text-4xl font-bold dark:text-white lg:text-5xl">Choose Your Plan</h2>
      <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">Simple, transparent pricing</p>
    </div>
    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
      {[
        { name: "Basic", price: "$0", features: ["Access to 5 AI Models", "Basic Support", "1 User"] },
        { name: "Pro", price: "$29", features: ["Access to all AI Models", "Priority Support", "5 Users", "API Access"], popular: true },
        { name: "Enterprise", price: "$99", features: ["Everything in Pro", "Dedicated Support", "Unlimited Users", "Custom Integrations"] }
      ].map((plan, i) => (
        <div key={i} className={`relative rounded-3xl border p-8 transition-transform hover:scale-105 ${
          plan.popular ? 'border-red-500 bg-red-50 shadow-xl shadow-red-500/10 dark:bg-red-950/20' : 'border-zinc-200 dark:border-zinc-800'}`}>
          {plan.popular && (
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-red-500 px-4 py-1 text-xs font-bold text-white">MOST POPULAR</span>
          )}
          <h3 className="text-2xl font-bold dark:text-white">{plan.name}</h3>
          <div className="mt-4 text-4xl font-bold dark:text-white">{plan.price}<span className="text-lg text-zinc-500">/mo</span></div>
          <ul className="mt-6 space-y-3 text-zinc-600 dark:text-zinc-400">
            {plan.features.map((f, j) => <li key={j}>✓ {f}</li>)}
          </ul>
          <button onClick={() => toast.success(`Selected ${plan.name} plan!`)}
            className={`mt-8 w-full rounded-xl py-3 font-semibold transition ${
              plan.popular ? 'bg-red-600 text-white hover:bg-red-700' :
              'bg-zinc-100 text-zinc-900 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-white dark:hover:bg-zinc-700'}`}>
            Get Started
          </button>
        </div>
      ))}
    </div>
  </section>
);
export default Pricing;
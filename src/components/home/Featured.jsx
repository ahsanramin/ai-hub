import { motion } from "framer-motion";
import { models } from "../../data/models";
import { useCart } from "../../context/CartContext"; // Import useCart
import { toast } from "react-toastify";

const Featured = () => {
  const { addToCart } = useCart(); // Access the addToCart function

  const handleAddToCart = (model) => {
    addToCart(model);
    toast.success(`${model.title} added to cart! 🛒`);
  };

  return (
    <section className="mx-auto max-w-7xl px-6">
      <div className="mb-16 text-center">
        <h2 className="text-4xl font-bold text-zinc-900 lg:text-5xl dark:text-white">Choose Your AI Model</h2>
        <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">One subscription gives you access to all frontier AI models</p>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {models.map((model, index) => (
          <motion.div key={model.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: (index % 6) * 0.05 }}
            className="group relative rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm transition-all hover:-translate-y-2 hover:shadow-2xl dark:border-zinc-800 dark:bg-zinc-900">
            {model.status && (
              <span className={`absolute right-6 top-6 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-white ${
                model.status === 'popular' ? 'bg-red-500' : model.status === 'favourite' ? 'bg-orange-500' : 'bg-amber-500'}`}>
                {model.status}
              </span>
            )}
            <div className="mb-6 h-16 w-16 overflow-hidden rounded-2xl bg-zinc-100 p-2 dark:bg-zinc-800">
              <img src={model.image} alt={model.title} className="h-full w-full object-contain" loading="lazy" />
            </div>
            <h3 className="mb-2 text-2xl font-bold dark:text-white">{model.title}</h3>
            <p className="mb-6 whitespace-pre-line text-sm text-zinc-600 dark:text-zinc-400">{model.description}</p>
            <div className="mb-6 flex items-end gap-2">
              <span className="text-3xl font-bold text-zinc-900 dark:text-white">{model.price === 0 ? "Free" : `$${model.price}`}</span>
              {model.price > 0 && <span className="text-sm text-zinc-500">/month</span>}
            </div>
            <button onClick={() => handleAddToCart(model)}
              className="w-full rounded-xl bg-red-600 py-3 font-semibold text-white transition hover:bg-red-700">
              Add to Cart
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
export default Featured;
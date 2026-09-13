import { Link } from "react-router-dom";
import { Trash2, ArrowLeft, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";

const Cart = () => {
  const { cartItems, removeFromCart, getCartTotal, clearCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-24 text-center">
        <ShoppingBag className="mx-auto mb-6 h-24 w-24 text-zinc-300 dark:text-zinc-700" />
        <h1 className="mb-4 text-4xl font-bold dark:text-white">Your Cart is Empty</h1>
        <p className="mb-8 text-zinc-600 dark:text-zinc-400">Looks like you haven't added any AI models yet.</p>
        <Link to="/" className="inline-block rounded-xl bg-red-600 px-8 py-4 font-semibold text-white transition hover:bg-red-700">
          Browse AI Models
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-24">
      <Link to="/" className="mb-8 inline-flex items-center gap-2 text-zinc-600 hover:text-red-500 dark:text-zinc-400">
        <ArrowLeft size={20} /> Continue Shopping
      </Link>
      <h1 className="mb-12 text-4xl font-bold dark:text-white">Your Cart</h1>

      <div className="space-y-4">
        {cartItems.map((item) => (
          <div key={item.id} className="flex flex-col gap-4 sm:flex-row sm:items-center justify-between rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 overflow-hidden rounded-xl bg-zinc-100 p-2 dark:bg-zinc-800">
                <img src={item.image} alt={item.title} className="h-full w-full object-contain" />
              </div>
              <div>
                <h3 className="text-xl font-bold dark:text-white">{item.title}</h3>
                <p className="text-sm text-zinc-500">{item.description.split('\n')[0]}</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-2xl font-bold dark:text-white">
                {item.price === 0 ? "Free" : `$${item.price}`}
              </div>
              <button onClick={() => { removeFromCart(item.id); toast.error(`${item.title} removed from cart`); }}
                className="rounded-full p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition">
                <Trash2 size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-3xl bg-zinc-900 p-8 dark:bg-zinc-900">
        <div className="mb-6 flex items-center justify-between text-2xl font-bold text-white">
          <span>Total</span>
          <span className="text-red-500">${getCartTotal()}</span>
        </div>
        <button onClick={() => { toast.success("Checkout successful! 🎉"); clearCart(); }}
          className="w-full rounded-xl bg-red-600 py-4 text-lg font-semibold text-white transition hover:bg-red-700">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
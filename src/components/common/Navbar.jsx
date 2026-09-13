import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Moon, Sun, Menu, X, ShoppingCart, Sparkles } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { useCart } from "../../context/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const { getCartCount } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const cartCount = getCartCount();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled ? "border-b border-zinc-200 bg-white/90 backdrop-blur-xl shadow-sm dark:border-zinc-800 dark:bg-zinc-950/90" : "bg-transparent"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold group">
          <Sparkles className="h-7 w-7 text-red-500 transition-transform group-hover:rotate-12" />
          <span className="bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent">AI Hub</span>
        </Link>
        
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link key={link.name} to={link.path}
              className={`relative text-sm font-medium transition-colors hover:text-red-500 ${location.pathname === link.path ? 'text-red-500' : 'text-zinc-600 dark:text-zinc-400'}`}>
              {link.name}
              {location.pathname === link.path && (
                <motion.div layoutId="nav-underline" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-red-500 rounded-full" />
              )}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <button onClick={toggleTheme} className="rounded-full p-2.5 text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800 transition hover:scale-110">
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          
          {/* CART BUTTON: Changed to Link and removed toast */}
          <Link to="/cart" className="relative rounded-full p-2.5 text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800 transition hover:scale-110">
            <ShoppingCart size={18} />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>
          
          <button onClick={() => toast.success("Welcome to AI Hub! 🚀")}
            className="rounded-full bg-gradient-to-r from-red-600 to-red-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-red-500/30 transition hover:shadow-red-500/50 hover:scale-105">
            Get Started
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button onClick={toggleTheme} className="p-2 text-zinc-600 dark:text-zinc-400">
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          
          {/* MOBILE CART BUTTON: Changed to Link */}
          <Link to="/cart" className="relative p-2 text-zinc-600 dark:text-zinc-400">
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>
          
          <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-zinc-600 dark:text-zinc-400">
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-zinc-200 bg-white px-6 md:hidden dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex flex-col gap-4 py-4">
              {navLinks.map((link) => (
                <Link key={link.name} to={link.path} onClick={() => setIsOpen(false)} className="text-lg font-medium text-zinc-800 dark:text-zinc-200">{link.name}</Link>
              ))}
              <button onClick={() => { toast.success("Welcome to AI Hub! 🚀"); setIsOpen(false); }}
                className="w-full rounded-xl bg-red-600 py-3 font-semibold text-white">Get Started</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
export default Navbar;
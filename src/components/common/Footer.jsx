import { Link } from "react-router-dom";
import { FaTwitter, FaGithub, FaLinkedin, FaYoutube } from "react-icons/fa";
import { Sparkles } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-zinc-200 bg-zinc-50 pt-16 pb-10 dark:border-zinc-800 dark:bg-zinc-950">
    <div className="mx-auto max-w-7xl px-6">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="mb-6 flex items-center gap-3">
            <Sparkles className="h-8 w-8 text-red-500" />
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">AI Hub</h2>
          </div>
          <p className="max-w-md text-zinc-600 dark:text-zinc-400">One subscription. Access to all frontier AI models in a single powerful platform.</p>
          <div className="mt-6 flex gap-3">
            {[FaTwitter, FaGithub, FaLinkedin, FaYoutube].map((Icon, i) => (
              <a key={i} href="#" className="rounded-full bg-zinc-200 p-2 text-zinc-600 hover:bg-red-500 hover:text-white transition dark:bg-zinc-800 dark:text-zinc-400">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
        <div className="md:col-span-2">
          <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-red-500">Product</h3>
          <ul className="space-y-3 text-zinc-600 dark:text-zinc-400">
            <li><Link to="/" className="hover:text-red-500 transition">Models</Link></li>
            <li><Link to="/" className="hover:text-red-500 transition">Pricing</Link></li>
            <li><Link to="/" className="hover:text-red-500 transition">Features</Link></li>
          </ul>
        </div>
        <div className="md:col-span-2">
          <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-red-500">Company</h3>
          <ul className="space-y-3 text-zinc-600 dark:text-zinc-400">
            <li><Link to="/about" className="hover:text-red-500 transition">About Us</Link></li>
            <li><Link to="/blog" className="hover:text-red-500 transition">Blog</Link></li>
            <li><Link to="/contact" className="hover:text-red-500 transition">Contact</Link></li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-red-500">Legal</h3>
          <ul className="space-y-3 text-zinc-600 dark:text-zinc-400">
            <li><Link to="/privacy" className="hover:text-red-500 transition">Privacy Policy</Link></li>
            <li><Link to="/privacy" className="hover:text-red-500 transition">Terms of Service</Link></li>
          </ul>
        </div>
      </div>
      <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-zinc-200 pt-8 text-sm text-zinc-500 md:flex-row dark:border-zinc-800">
        <div>© {new Date().getFullYear()} AI Hub. All rights reserved.</div>
        <div>Made with ❤️ for AI enthusiasts</div>
      </div>
    </div>
  </footer>
);
export default Footer;
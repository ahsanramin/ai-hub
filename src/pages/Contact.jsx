import { toast } from "react-toastify";
import { Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Message sent successfully! 🎉");
    e.target.reset();
  };
  return (
    <div className="mx-auto max-w-7xl px-6 py-24">
      <h1 className="mb-4 text-center text-5xl font-bold dark:text-white">Get in Touch</h1>
      <p className="mb-12 text-center text-zinc-600 dark:text-zinc-400">We'd love to hear from you</p>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        <div className="space-y-6">
          {[
            { icon: Mail, label: "Email", value: "hello@aihub.com" },
            { icon: Phone, label: "Phone", value: "+1 (555) 000-0000" },
            { icon: MapPin, label: "Address", value: "123 AI Street, Tech City" }
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800">
              <div className="rounded-full bg-red-100 p-3 text-red-500 dark:bg-red-950/40"><item.icon size={20} /></div>
              <div><div className="text-sm text-zinc-500">{item.label}</div><div className="font-semibold dark:text-white">{item.value}</div></div>
            </div>
          ))}
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" placeholder="Your Name" required className="w-full rounded-xl border border-zinc-300 bg-transparent p-4 outline-none focus:ring-2 focus:ring-red-500 dark:border-zinc-700 dark:text-white" />
          <input type="email" placeholder="Your Email" required className="w-full rounded-xl border border-zinc-300 bg-transparent p-4 outline-none focus:ring-2 focus:ring-red-500 dark:border-zinc-700 dark:text-white" />
          <textarea placeholder="Your Message" rows="5" required className="w-full rounded-xl border border-zinc-300 bg-transparent p-4 outline-none focus:ring-2 focus:ring-red-500 dark:border-zinc-700 dark:text-white" />
          <button type="submit" className="w-full rounded-xl bg-red-600 py-4 font-semibold text-white transition hover:bg-red-700 shadow-lg shadow-red-500/30">Send Message</button>
        </form>
      </div>
    </div>
  );
};
export default Contact;
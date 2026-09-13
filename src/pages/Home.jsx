import Hero from "../components/home/Hero";
import Featured from "../components/home/Featured";
import Stats from "../components/home/Stats";
import HowItWorks from "../components/home/HowItWorks";
import Categories from "../components/home/Categories";
import TrustSection from "../components/home/TrustSection";
import Pricing from "../components/home/Pricing";
import TopExperts from "../components/home/TopExperts";
import Testimonials from "../components/home/Testimonials";
import BlogSection from "../components/home/BlogSection";
import MeetTheAdmin from "../components/home/MeetTheAdmin";
import FAQ from "../components/home/FAQ";
import CTA from "../components/home/CTA";

const Home = () => (
  <div className="space-y-24 pb-24">
    <Hero /><Featured /><Stats /><HowItWorks /><Categories />
    <TrustSection /><Pricing /><TopExperts /><Testimonials />
    <BlogSection /><MeetTheAdmin /><FAQ /><CTA />
  </div>
);
export default Home;
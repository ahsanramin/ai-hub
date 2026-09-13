import { Outlet } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import ScrollToTop from "../components/common/ScrollToTop";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const MainLayout = () => (
  <div className="flex min-h-screen flex-col font-sans">
    <ScrollToTop />
    <Navbar />
    <main className="flex-1"><Outlet /></main>
    <Footer />
    <ToastContainer position="bottom-right" autoClose={2500} theme="colored" />
  </div>
);
export default MainLayout;
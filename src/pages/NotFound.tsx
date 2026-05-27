import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { usePageTitle } from "@/hooks/use-page-title";

const NotFound = () => {
  usePageTitle("Page Not Found");
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <>
      <Navbar />
      <div className="min-h-screen flex items-center justify-center bg-[#0F1A2E] pt-20">
        <div className="text-center px-6">
          <span
            className="font-body text-sm font-medium tracking-wide text-white/80 mb-4 block"
            data-animate="hero-sub"
          >
            Page not found
          </span>
          <h1
            className="text-[clamp(6rem,20vw,12rem)] font-display font-bold text-terracotta leading-none tracking-tighter mb-6"
            data-animate="hero-headline"
          >
            404
          </h1>
          <p
            className="text-white/80 font-body text-base mb-10 max-w-md mx-auto text-pretty"
            data-animate="hero-sub"
          >
            The page you're looking for doesn't exist or has been moved.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-terracotta text-white px-7 py-3.5 font-body font-bold text-sm hover:bg-terracotta-dark active:scale-[0.98] transition-all duration-300"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default NotFound;

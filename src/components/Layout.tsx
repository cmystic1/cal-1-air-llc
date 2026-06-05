import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import SmoothScroll from "./SmoothScroll";
import { usePageAnimations } from "@/hooks/usePageAnimations";

function AnimatedOutlet() {
  usePageAnimations();
  return <Outlet />;
}

export default function Layout() {
  return (
    <SmoothScroll>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <AnimatedOutlet />
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}

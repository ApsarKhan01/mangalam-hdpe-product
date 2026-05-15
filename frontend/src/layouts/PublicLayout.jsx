import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import StickyHeader from "../components/StickyHeader";

export default function PublicLayout() {
  return (
    <div className="relative min-h-screen">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-40 mix-blend-multiply"
        aria-hidden="true"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.35'/%3E%3C/svg%3E")`,
        }}
      />
      <Header />
      <StickyHeader />
      <main id="main-content" className="relative z-[1] pt-5 pb-12">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

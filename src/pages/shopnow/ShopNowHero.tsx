import { useEffect, useState } from "react";
import { FaArrowDown, FaArrowRight } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
import top from "../../assets/shop/top.png";

const ShopNowHero = () => {
  const [showSticky, setShowSticky] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowSticky(window.scrollY > 300);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ================= HERO (40vh) ================= */}
      <div className="flex min-h-[40vh] w-full justify-center px-4">
        <div className="relative my-6 md:my-2 flex w-[90%] items-center overflow-hidden rounded-3xl bg-linear-to-br from-red-700 via-red-600 to-red-800 px-6 py-6 md:py-0 shadow-xl md:w-[70%] md:px-10">
          {/* decorative glow */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-black/20 blur-3xl" />

          <div className="relative flex w-full flex-col items-center justify-between gap-6 md:flex-row md:gap-10">
            {/* text + CTA */}
            <div className="flex max-w-lg flex-col gap-4 text-center md:text-left">
              <h1 className="animate-[slideUp_0.6s_ease] text-2xl font-extrabold leading-tight text-white md:text-4xl">
                Customize Your Own <br className="hidden md:block" /> T-Shirt
              </h1>

              <p className="animate-[slideUp_0.6s_ease_0.1s_both] text-sm text-white/90 md:text-base">
                Pick a design from our gallery or add your own Christian
                message — the choice is yours.
              </p>

             {/* NEW — bigger on mobile */}
      <div className="animate-[slideUp_0.6s_ease_0.2s_both] flex w-full flex-col gap-3 sm:flex-row md:w-auto">
        <Link
          to="/customize"
          className="group inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-white px-6 text-base font-bold text-[#010738] shadow-lg transition-all duration-300 hover:bg-[#010738] hover:text-white active:scale-[0.98] sm:h-12 sm:w-auto sm:flex-1 sm:text-sm"
        >
          Start Customizing
          <FaArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 sm:h-4 sm:w-4" />
        </Link>

        <a
          href="#gallery"
          className="group inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl border-2 border-white/80 bg-transparent px-6 text-base font-bold text-white transition-all duration-300 hover:bg-white hover:text-[#010738] active:scale-[0.98] sm:h-12 sm:w-auto sm:flex-1 sm:text-sm"
        >
          Our Available Designs
          <FaArrowDown className="h-5 w-5 transition-transform duration-300 group-hover:translate-y-0.5 sm:h-4 sm:w-4" />
        </a>
      </div>
            </div>

            {/* image */}
            <div className="animate-[float_4s_ease-in-out_infinite] shrink-0">
              <img
                src={top}
                alt="Custom T-Shirt"
                className="w-32 drop-shadow-2xl sm:w-40 md:w-56"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ================= STICKY CTA BAR ================= */}
      {!dismissed && (
        <div
          className={[
            "fixed inset-x-0 z-40 flex justify-center px-4 transition-all duration-500",
            "top-16",
            showSticky
              ? "translate-y-0 opacity-100"
              : "-translate-y-24 opacity-0 pointer-events-none",
          ].join(" ")}
        >
          <div className="flex w-full max-w-3xl items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#010738]/95 px-4 py-3 shadow-2xl backdrop-blur-md">
            <p className="hidden text-sm font-medium text-white sm:block">
              Ready to design your own T-shirt?
            </p>

            <div className="flex flex-1 items-center justify-end gap-2">
              <a
                href="#gallery"
                className="hidden h-9 items-center justify-center rounded-xl border border-white/40 px-4 text-xs font-bold text-white transition-all duration-300 hover:bg-white hover:text-[#010738] sm:inline-flex"
              >
                Browse Designs
              </a>

              <Link
                to="/customize"
                className="group inline-flex h-9 items-center justify-center gap-2 rounded-xl bg-[#f81121] px-4 text-xs font-bold text-white transition-all duration-300 hover:bg-white hover:text-[#f81121] active:scale-[0.98]"
              >
                Start Customizing
                <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <button
                onClick={() => setDismissed(true)}
                aria-label="Dismiss"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
      `}</style>
    </>
  );
};

export default ShopNowHero;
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
      // show sticky bar once user scrolls past ~300px
      setShowSticky(window.scrollY > 300);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ================= HERO ================= */}
      <div className="w-full flex justify-center px-4">
        <div className="relative my-10 w-[90%] overflow-hidden rounded-3xl bg-linear-to-br from-red-700 via-red-600 to-red-800 px-6 py-10 shadow-xl md:w-[70%] md:px-14 md:py-0">
          {/* decorative glow */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-black/20 blur-3xl" />

          <div className="relative flex flex-col items-center justify-between gap-10 md:flex-row">
            {/* text + CTA */}
            <div className="flex max-w-lg flex-col gap-6 text-center md:text-left">
              <h1 className="animate-[slideUp_0.6s_ease] text-3xl font-extrabold leading-tight text-white md:text-5xl">
                Want to Customize <br className="hidden md:block" /> Your Own T-Shirt?
              </h1>

              <p className="animate-[slideUp_0.6s_ease_0.1s_both] text-base text-white/90 md:text-xl">
                Add your own Christian message and <br className="hidden md:block" /> make it uniquely yours.
              </p>

              <div className="animate-[slideUp_0.6s_ease_0.2s_both] flex flex-col gap-2">
                <Link
                  to="/customize"
                  className="group inline-flex h-12 w-full items-center justify-center gap-3 rounded-xl bg-[#010738] px-6 font-semibold text-white shadow-lg transition-all duration-300 hover:bg-white hover:text-[#010738] hover:shadow-xl active:scale-[0.98] md:w-80"
                >
                  Start Customizing Now
                  <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                 <a href="#gallery">
                   <button
                  
                  className="group inline-flex h-12 w-full items-center justify-center gap-3 rounded-xl bg-[#010738] px-6 font-semibold text-white shadow-lg transition-all duration-300 hover:bg-white hover:text-[#010738] hover:shadow-xl active:scale-[0.98] md:w-80"
                >
                  Our Available Design
                  <FaArrowDown className="transition-transform duration-300 group-hover:translate-x-1" />
                </button>
                 </a>
              </div>
            </div>

            {/* image */}
            <div className="animate-[float_4s_ease-in-out_infinite]">
              <img
                src={top}
                alt="Custom T-Shirt"
                className="w-56 drop-shadow-2xl md:w-72"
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
            // sits below a 64px navbar — adjust top-16 if your navbar is taller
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
              <Link
                to="/customize"
                className="group inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#f81121] px-5 text-sm font-bold text-white transition-all duration-300 hover:bg-white hover:text-[#f81121] active:scale-[0.98]"
              >
                Start Customizing
                <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <button
                onClick={() => setDismissed(true)}
                aria-label="Dismiss"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-white/70 transition hover:bg-white/10 hover:text-white"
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
import { Link } from "react-router-dom";

interface Step {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const STEPS: Step[] = [
  {
    number: "01",
    title: "Choose Your Style",
    description:
      "Browse round-necks and polos in seven colorways. Pick your size — M, L, or XL — and set your quantity.",
    icon: (
      <svg
        className="h-7 w-7"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
        />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Customize Your Inscription",
    description:
      "Type a Kingdom-based message or pick a default. Preview it live on the garment — front only, or front and back.",
    icon: (
      <svg
        className="h-7 w-7"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
        />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Delivered to Your Door",
    description:
      "Pay securely with Paystack, get your Order-ID instantly, and track every stage — from production to delivery.",
    icon: (
      <svg
        className="h-7 w-7"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"
        />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section className="relative w-full overflow-hidden bg-[#FFFFFF] py-16 sm:py-20 lg:py-24">
      <div className="flex w-full justify-center">
        <div className="w-[90%]">
          {/* ===== Section header ===== */}
          <div className="mb-12 flex flex-col items-center text-center sm:mb-16">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#09032F]/50" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#09032F]/70 sm:text-xs">
                How It Works
              </span>
              <span className="h-px w-8 bg-[#09032F]/50" />
            </div>
            <h2 className="max-w-2xl text-3xl font-black leading-tight tracking-tight text-[#09032F] sm:text-4xl lg:text-5xl">
              From idea to doorstep
              <br />
              <span className="text-[#09032F]/40">in three simple steps.</span>
            </h2>
          </div>

          {/* ===== Steps ===== */}
          <div className="relative grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6 lg:gap-8">
            {/* Connector line (desktop only) */}
            <div className="pointer-events-none absolute left-[16.66%] right-[16.66%] top-14 hidden h-px bg-[#09032F]/10 sm:block" />

            {STEPS.map((step, 
            // i
        ) => (
              <div
                key={step.number}
                className="group relative flex flex-col items-center text-center transition-transform duration-300 hover:-translate-y-1"
              >
                {/* Numbered icon circle */}
                <div className="relative z-10 mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#09032F]/10 bg-[#FFFFFF] text-[#09032F] shadow-[0_4px_20px_-6px_rgba(9,3,47,0.15)] transition-all duration-300 group-hover:border-[#ED3237]/30 group-hover:text-[#ED3237] group-hover:shadow-[0_10px_30px_-10px_rgba(237,50,55,0.4)]">
                  {step.icon}
                </div>

                {/* Step number badge */}
                <span className="mb-2 text-[10px] font-bold uppercase tracking-[0.3em] text-[#ED3237]">
                  Step {step.number}
                </span>

                {/* Title */}
                <h3 className="mb-2 text-lg font-black leading-tight text-[#09032F] sm:text-xl">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="max-w-xs text-sm leading-relaxed text-[#09032F]/60">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {/* ===== Bottom CTA ===== */}
          <div className="mt-14 flex justify-center sm:mt-16">
            <Link
              to="/shop-now"
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-[#09032F] px-9 py-4 text-sm font-semibold uppercase tracking-wider text-[#FFFFFF] transition-all duration-300 hover:shadow-[0_10px_30px_-10px_rgba(9,3,47,0.6)]"
            >
              <span className="relative z-10 flex items-center gap-2">
                Start Designing
                <svg
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </span>
              <span className="absolute inset-0 -translate-x-full bg-[#09032F]/85 transition-transform duration-300 group-hover:translate-x-0" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
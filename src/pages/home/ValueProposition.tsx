/* ---------- Value Proposition / Trust Strip ---------- */

interface Prop {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const PROPS: Prop[] = [
  {
    title: "Worldwide Delivery",
    description: "Shipped to your door, anywhere.",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    title: "Front & Back Custom",
    description: "Inscriptions on both sides.",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
    ),
  },
  {
    title: "Sizes M – XL",
    description: "A fit for every frame.",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
        />
      </svg>
    ),
  },
  {
    title: "Secure Payment",
    description: "Powered by Paystack.",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
  },
];

export default function ValueProposition() {
  return (
    <section className="relative w-full border-y border-[#09032F]/10 bg-[#FFFFFF]">
      <div className="flex w-full justify-center">
        <div className="w-[90%]">
          <div className="grid grid-cols-2 divide-x divide-[#09032F]/10 lg:grid-cols-4">
            {PROPS.map((prop, i) => (
              <div
                key={prop.title}
                className={`group flex flex-col items-center gap-3 px-3 py-6 text-center transition-colors duration-300 hover:bg-[#09032F]/5 sm:flex-row sm:items-start sm:gap-4 sm:px-6 sm:py-8 sm:text-left lg:px-8 ${
                  // Remove left border on first item of each row on mobile (2-col)
                  i % 2 === 0 ? "border-l-0" : ""
                } ${i < 2 ? "border-b border-[#09032F]/10 lg:border-b-0" : ""}`}
              >
                {/* Icon */}
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#09032F]/5 text-[#09032F] transition-colors duration-300 group-hover:bg-[#ED3237]/10 group-hover:text-[#ED3237]">
                  {prop.icon}
                </div>

                {/* Text */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-[#09032F] sm:text-sm">
                    {prop.title}
                  </h3>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#09032F]/60 sm:text-xs">
                    {prop.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
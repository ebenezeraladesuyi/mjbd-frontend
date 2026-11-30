interface Testimonial {
  quote: string;
  name: string;
  role: string;
  initials: string;
  rating: number;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "The inscription quality is exceptional. I ordered front and back, and the print has held up through countless washes. The message on my tee was very catchy.",
    name: "Tunde A.",
    role: "Lagos, Nigeria",
    initials: "TA",
    rating: 5,
  },
  {
    quote:
      "Sizing was spot on, delivery came earlier than expected, and the fabric feels premium. The preview tool made me confident before I paid.",
    name: "Amara O.",
    role: "Abuja, Nigeria",
    initials: "AO",
    rating: 5,
  },
  {
    quote:
      "Ordered from London and it arrived in a short time. Tracking was accurate the whole way. Already planning my next two.",
    name: "David K.",
    role: "London, UK",
    initials: "DK",
    rating: 5,
  },
  {
    quote:
      "The polo fits like it was tailored for me. Custom text on the back is exactly what I sent. Zero complaints.",
    name: "Chiamaka E.",
    role: "Port Harcourt, Nigeria",
    initials: "CE",
    rating: 5,
  },
];

export default function Testimonials() {
  const [featured, ...rest] = TESTIMONIALS;

  return (
    <section className="relative w-full overflow-hidden bg-[#09032F] py-16 sm:py-20 lg:py-24">
      <div className="flex w-full justify-center">
        <div className="w-[90%]">
          {/* ===== Section header ===== */}
          <div className="mb-12 flex flex-col gap-6 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-[#FFFFFF]/40" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#FFFFFF]/70 sm:text-xs">
                  What They're Saying
                </span>
              </div>
              <h2 className="text-3xl font-black leading-tight tracking-tight text-[#FFFFFF] sm:text-4xl lg:text-5xl">
                Worn with pride.
                <br />
                <span className="text-[#FFFFFF]/40">Reviewed with love.</span>
              </h2>
            </div>

            {/* Aggregate rating */}
            <div className="flex items-center gap-3 self-start rounded-full border border-[#FFFFFF]/15 px-4 py-2 sm:self-auto">
              <Stars rating={5} size="sm" light />
              <span className="text-xs font-semibold text-[#FFFFFF]/80">
                4.9 · 200+ orders
              </span>
            </div>
          </div>

          {/* ===== Grid: featured + stacked ===== */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-5 lg:gap-8">
            {/* Featured — large quote */}
            <div className="group relative lg:col-span-3">
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-[#FFFFFF] p-8 transition-transform duration-300 group-hover:-translate-y-1 sm:p-10 lg:p-12">
                {/* Giant quote mark */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-4 -top-8 select-none text-[14rem] font-black leading-none text-[#09032F]/5"
                >
                  &ldquo;
                </span>

                <div className="relative z-10">
                  <Stars rating={featured.rating} />
                  <p className="mt-6 text-lg font-medium leading-relaxed text-[#09032F] sm:text-xl lg:text-2xl">
                    &ldquo;{featured.quote}&rdquo;
                  </p>
                </div>

                {/* Author */}
                <div className="relative z-10 mt-8 flex items-center gap-4">
                  <Avatar initials={featured.initials} large />
                  <div>
                    <p className="text-sm font-bold text-[#09032F] sm:text-base">
                      {featured.name}
                    </p>
                    <p className="text-xs text-[#09032F]/50 sm:text-sm">
                      {featured.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stacked — 3 smaller quotes */}
            <div className="flex flex-col gap-6 lg:col-span-2 lg:gap-8">
              {rest.map((t) => (
                <div
                  key={t.name}
                  className="group flex flex-1 flex-col justify-between rounded-2xl border border-[#FFFFFF]/10 bg-[#FFFFFF]/5 p-6 backdrop-blur-sm transition-all duration-300 hover:border-[#ED3237]/40 hover:bg-[#FFFFFF]/10 sm:p-7"
                >
                  <div>
                    <Stars rating={t.rating} size="sm" light />
                    <p className="mt-3 text-sm leading-relaxed text-[#FFFFFF]/80 sm:text-[15px]">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-5 flex items-center gap-3">
                    <Avatar initials={t.initials} />
                    <div>
                      <p className="text-xs font-bold text-[#FFFFFF] sm:text-sm">
                        {t.name}
                      </p>
                      <p className="text-[10px] text-[#FFFFFF]/50 sm:text-xs">
                        {t.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Helpers ---------- */

function Stars({
  rating,
  size = "md",
  light = false,
}: {
  rating: number;
  size?: "sm" | "md";
  light?: boolean;
}) {
  const dim = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4 sm:h-5 sm:w-5";
  const color = light ? "text-[#ED3237]" : "text-[#ED3237]";
  return (
    <div className={`flex items-center gap-1 ${color}`} aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`${dim} ${i < rating ? "fill-current" : "fill-current opacity-25"}`}
          viewBox="0 0 20 20"
        >
          <path d="M10 15.27l-5.18 3.02 1.4-5.9L1.54 8.1l6.02-.5L10 2l2.44 5.6 6.02.5-4.68 4.29 1.4 5.9z" />
        </svg>
      ))}
    </div>
  );
}

function Avatar({
  initials,
  large = false,
}: {
  initials: string;
  large?: boolean;
}) {
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full bg-[#09032F] font-black tracking-wide text-[#FFFFFF] ring-2 ring-[#ED3237]/30 ${
        large ? "h-12 w-12 text-sm" : "h-9 w-9 text-[11px]"
      }`}
    >
      {initials}
    </div>
  );
}
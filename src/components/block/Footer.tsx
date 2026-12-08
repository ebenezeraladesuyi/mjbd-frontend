import { Link } from "react-router-dom";
import logo from "../../assets/logo/logo-white.png"

const QUICK_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Track Order", to: "/track" },
  { label: "Shop Now", to: "/shop-now" },
];

const SUPPORT_LINKS = [
  { label: "Shipping & Delivery", to: "/shipping" },
  { label: "Returns Policy", to: "/returns" },
  { label: "Size Guide", to: "/size-guide" },
  { label: "FAQ", to: "/faq" },
  { label: "Privacy Policy", to: "/privacy" },
];

const SOCIALS = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    label: "X (Twitter)",
    href: "https://twitter.com",
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://tiktok.com",
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 15.68a6.34 6.34 0 0010.86 4.51 6.28 6.28 0 001.91-4.48V9.07a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-2.95-.5z" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/",
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative w-full overflow-hidden bg-[#09032F] text-[#FFFFFF]">
      {/* Top accent hairline */}
      <div className="h-px w-full bg-linear-to-r from-transparent via-[#ED3237]/60 to-transparent" />

      <div className="flex w-full justify-center">
        <div className="w-[90%]">
          {/* ===== Main footer grid ===== */}
          <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 sm:gap-12 sm:py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
            {/* Brand column */}
            <div className="lg:col-span-5">
              <Link
                to="/"
                className="group inline-block"
                aria-label="MJBD Home"
              >
                {/* <span className="text-2xl font-black tracking-[0.25em] text-[#FFFFFF] transition-colors duration-300 group-hover:text-[#ED3237] sm:text-3xl">
                  LOGO
                </span> */}
                <img src={logo} className="w-33" alt="" />
              </Link>

              <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#FFFFFF]/60">
                Kingdom streetwear built for the bold. Premium round-necks,
                polos and hoodies with customizable inscriptions — delivered
                worldwide.
              </p>

              {/* Socials */}
              <div className="mt-6 flex items-center gap-3">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FFFFFF]/15 text-[#FFFFFF]/70 transition-all duration-300 hover:border-[#ED3237] hover:bg-[#ED3237] hover:text-[#FFFFFF]"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h4 className="text-xs font-bold uppercase tracking-[0.25em] text-[#FFFFFF]/40">
                Explore
              </h4>
              <ul className="mt-5 space-y-3">
                {QUICK_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="group relative inline-block text-sm text-[#FFFFFF]/70 transition-colors duration-300 hover:text-[#FFFFFF]"
                    >
                      {link.label}
                      <span className="pointer-events-none absolute -bottom-0.5 left-0 h-px w-0 bg-[#ED3237] transition-all duration-300 group-hover:w-full" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support Links */}
            <div className="lg:col-span-2">
              <h4 className="text-xs font-bold uppercase tracking-[0.25em] text-[#FFFFFF]/40">
                Support
              </h4>
              <ul className="mt-5 space-y-3">
                {SUPPORT_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="group relative inline-block text-sm text-[#FFFFFF]/70 transition-colors duration-300 hover:text-[#FFFFFF]"
                    >
                      {link.label}
                      <span className="pointer-events-none absolute -bottom-0.5 left-0 h-px w-0 bg-[#ED3237] transition-all duration-300 group-hover:w-full" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="lg:col-span-3">
              <h4 className="text-xs font-bold uppercase tracking-[0.25em] text-[#FFFFFF]/40">
                Get in Touch
              </h4>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <svg
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#ED3237]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <a
                    href="mailto:hello@mjbd.com"
                    className="text-[#FFFFFF]/70 transition-colors hover:text-[#FFFFFF]"
                  >
                    info@mjbd.com.ng
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <svg
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#ED3237]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <a
                    href="tel:+2348000000000"
                    className="text-[#FFFFFF]/70 transition-colors hover:text-[#FFFFFF]"
                  >
                    +234 800 000 0000
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <svg
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#ED3237]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span className="text-[#FFFFFF]/70">
                    Nigeria
                    <br />
                    <span className="text-[#FFFFFF]/40">
                      Shipping worldwide
                    </span>
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* ===== Bottom bar ===== */}
          <div className="flex flex-col items-center justify-between gap-4 border-t border-[#FFFFFF]/10 py-6 sm:flex-row">
            <p className="text-xs text-[#FFFFFF]/40">
              © {year} MJBD — Making JESUS a Big Deal. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-xs text-[#FFFFFF]/40">
              <Link
                to="/privacy"
                className="transition-colors hover:text-[#FFFFFF]"
              >
                Privacy
              </Link>
              <span aria-hidden>·</span>
              <Link
                to="/terms"
                className="transition-colors hover:text-[#FFFFFF]"
              >
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
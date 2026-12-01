// import React from 'react'

const Contact = () => (
  <div className="w-full min-h-screen bg-linear-to-br from-[#0b1528] via-[#101F3C] to-[#15274b] flex flex-col items-center justify-center px-4 py-12 md:py-20 overflow-hidden">
    {/* Decorative top bar */}
    <div className="w-full max-w-5xl h-1 bg-linear-to-r from-transparent via-[#C62835] to-transparent mb-10 md:mb-16" />

    <div className="w-full max-w-5xl flex flex-col items-center text-center gap-6 md:gap-8">
      {/* "Contact us" pill */}
      <div className="flex items-center justify-center gap-3 md:gap-4 animate-[fadeInDown_0.8s_ease-out]">
        <span className="w-8 md:w-14 h-0.5 md:h-[
        3px] bg-[#C62835] rounded-full" />
        <span className="text-[#C62835] text-xs md:text-lg font-semibold tracking-[0.3em] uppercase">
          Contact Us
        </span>
        <span className="w-8 md:w-14 h-0.5 md:h-0.75 bg-[#C62835] rounded-full" />
      </div>

      {/* Main heading */}
      <h1 className="text-white font-extrabold leading-tight text-4xl sm:text-5xl md:text-7xl lg:text-8xl animate-[fadeInUp_0.9s_ease-out_0.1s_both] bg-linear-to-r from-white via-white to-white/70 bg-clip-text">
        GET IN TOUCH
      </h1>

      {/* Subtitle */}
      <p className="text-white/70 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl animate-[fadeInUp_1s_ease-out_0.25s_both]">
        Have a question about an order, need a custom design, or want to know
        more about our collection? We&apos;d love to hear from you.
      </p>

      {/* CTA buttons */}
      <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 md:mt-6 animate-[fadeInUp_1.1s_ease-out_0.4s_both]">
        <a
          href="mailto:hello@yourbrand.com"
          className="group relative inline-flex items-center justify-center px-8 py-3.5 md:px-10 md:py-4 rounded-full bg-[#C62835] text-white font-semibold text-sm md:text-base shadow-lg shadow-[#C62835]/30 hover:shadow-[#C62835]/60 transition-all duration-300 hover:-translate-y-1 hover:scale-105"
        >
          <span className="mr-2">Send a Message</span>
          <svg
            className="w-4 h-4 md:w-5 md:h-5 transition-transform duration-300 group-hover:translate-x-1"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>

        <a
          href="#"
          className="inline-flex items-center justify-center px-8 py-3.5 md:px-10 md:py-4 rounded-full border border-white/20 text-white font-semibold text-sm md:text-base hover:bg-white hover:text-[#101F3C] transition-all duration-300 hover:-translate-y-1"
        >
          View Collection
        </a>
      </div>

      {/* Contact info grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 w-full mt-12 md:mt-16">
        {[
          {
            title: "Email",
            value: "hello@yourbrand.com",
            icon: (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            ),
          },
          {
            title: "Phone",
            value: "+1 (555) 123-4567",
            icon: (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            ),
          },
          {
            title: "Location",
            value: "New York, USA",
            icon: (
              <>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </>
            ),
          },
        ].map((item, i) => (
          <div
            key={item.title}
            className="group flex flex-col items-center gap-3 p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 hover:border-[#C62835]/40 transition-all duration-300 hover:-translate-y-1.5"
            style={{ animationDelay: `${0.55 + i * 0.1}s` }}
          >
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#C62835]/15 text-[#C62835] group-hover:bg-[#C62835] group-hover:text-white transition-all duration-300">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                {item.icon}
              </svg>
            </div>
            <p className="text-white/50 text-xs uppercase tracking-widest">
              {item.title}
            </p>
            <p className="text-white font-medium text-sm md:text-base">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default Contact;
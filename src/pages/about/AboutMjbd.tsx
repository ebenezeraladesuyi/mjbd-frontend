"use client";

import { BsStars } from "react-icons/bs";

const AboutMJBD = () => {
  return (
    <section className="w-full bg-white px-4 py-16 md:py-20 flex justify-center">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* Visual */}
        <div className="relative animate-[fadeInUp_0.8s_ease-out]">
          <div className="relative rounded-3xl overflow-hidden aspect-square bg-gradient-to-br from-[#101F3C] to-[#1e3560] flex items-center justify-center shadow-2xl">
            <div className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:20px_20px]" />
            <div className="relative text-center px-8">
              <BsStars className="text-[#C62835] text-6xl mx-auto mb-4" />
              <p className="text-white font-bold text-2xl md:text-3xl tracking-wide">
                MJBD
              </p>
              <p className="text-white/40 text-xs tracking-[0.3em] uppercase mt-2">
                Faith · Identity · Style
              </p>
            </div>
          </div>
        </div>

        {/* Copy */}
        <div className="animate-[fadeInUp_0.8s_ease-out_0.1s_both]">
          
          <h2 className="text-3xl md:text-4xl font-bold text-[#101F3C] leading-tight mb-5">
            About <span className="text-[#C62835]">MJBD</span>
          </h2>
          <div className="flex flex-col gap-4 text-[#101F3C]/60 text-base leading-relaxed">
            <p>
              MJBD is a faith-driven apparel brand built for people who want
              their style to speak before they do. We believe what you wear
              should reflect who you are — your beliefs, your story, your
              identity.
            </p>
            <p>
              Every design starts with purpose. We don&apos;t chase trends;
              we craft pieces that carry meaning, so you can wear your faith
              boldly and own your story with confidence.
            </p>
            <p>
              From the materials we choose to the messages we print, every
              detail is intentional. This isn&apos;t just clothing — it&apos;s
              a way to express what matters most to you.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMJBD;
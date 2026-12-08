"use client";

import { FiHeart } from "react-icons/fi";

const AboutOwner = () => {
  return (
    <section className="w-full bg-slate-50 border-y border-slate-200 px-4 py-16 md:py-20 flex justify-center">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* Copy */}
        <div className="order-2 lg:order-1 animate-[fadeInUp_0.8s_ease-out]">
          
          <h2 className="text-3xl md:text-4xl font-bold text-[#101F3C] leading-tight mb-5">
            About the <span className="text-[#C62835]">Owner</span>
          </h2>
          <div className="flex flex-col gap-4 text-[#101F3C]/60 text-base leading-relaxed">
            <p>
              MJBD was founded by someone who knows what it means to stand for
              something. Driven by faith and a passion for self-expression,
              the founder built MJBD to give people a way to wear their
              values — not hide them.
            </p>
            <p>
              What started as a personal mission grew into a brand that speaks
              to a community of people who refuse to blend in. The owner
              remains hands-on in every collection, making sure each piece
              reflects the brand&apos;s core message.
            </p>
            <p className="text-[#101F3C] font-medium italic border-l-2 border-[#C62835] pl-4">
              &ldquo;I didn&apos;t create MJBD to sell clothes. I created it to
              give people a way to wear what they believe.&rdquo;
            </p>
          </div>
        </div>

        {/* Visual */}
        <div className="relative order-1 lg:order-2 animate-[fadeInUp_0.8s_ease-out_0.1s_both]">
          <div className="relative rounded-3xl overflow-hidden aspect-[4/5] bg-gradient-to-br from-[#101F3C] to-[#1e3560] flex items-center justify-center shadow-2xl">
            <div className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:20px_20px]" />
            <div className="relative text-center px-8">
              <div className="w-24 h-24 rounded-full bg-[#C62835]/15 border border-[#C62835]/30 flex items-center justify-center mx-auto mb-4">
                <FiHeart className="text-[#C62835] text-4xl" />
              </div>
              <p className="text-white font-bold text-xl">The Founder</p>
              <p className="text-white/40 text-xs tracking-[0.3em] uppercase mt-2">
                Faith-driven · Hands-on
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutOwner;
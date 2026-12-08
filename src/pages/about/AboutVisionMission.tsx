"use client";

import { FiTarget, FiEye, FiHeart } from "react-icons/fi";
import { BsStars } from "react-icons/bs";
import { HiOutlineSparkles } from "react-icons/hi";

const AboutVisionMission = () => {
  return (
    <>
    <div className=" flex flex-col-reverse">
      <section className="w-full bg-white px-4 py-16 md:py-20 flex  justify-center">
        <div className="w-full max-w-4xl text-center animate-[fadeInUp_0.8s_ease-out]">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#C62835] mb-4 justify-center">
            <span className="w-8 h-[2px] bg-[#C62835]" /> Section 03
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#101F3C] leading-tight mb-6">
            Our <span className="text-[#C62835]">Vision</span>
          </h2>

          <div className="rounded-3xl bg-[#101F3C] p-8 md:p-12 shadow-2xl">
            <div className="w-14 h-14 rounded-2xl bg-[#C62835]/20 text-[#C62835] flex items-center justify-center mx-auto mb-6">
              <FiEye className="text-2xl" />
            </div>
            <p className="text-white text-lg md:text-2xl font-medium leading-relaxed">
              To become a global brand where faith meets fashion — a community
              where people wear their beliefs with pride and own their story
              without apology.
            </p>
            <p className="text-white/60 text-sm md:text-base mt-4 leading-relaxed">
              We envision a world where what you wear isn&apos;t just style —
              it&apos;s a declaration of who you are.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full bg-slate-50 border-t border-slate-200 px-4 py-16 md:py-20 flex justify-center">
        <div className="w-full max-w-4xl text-center animate-[fadeInUp_0.8s_ease-out]">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#C62835] mb-4 justify-center">
            <span className="w-8 h-[2px] bg-[#C62835]" /> Section 04
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#101F3C] leading-tight mb-6">
            Our <span className="text-[#C62835]">Mission</span>
          </h2>

          <div className="rounded-3xl bg-[#101F3C] p-8 md:p-12 shadow-2xl">
            <div className="w-14 h-14 rounded-2xl bg-[#C62835]/20 text-[#C62835] flex items-center justify-center mx-auto mb-6">
              <FiTarget className="text-2xl" />
            </div>
            <p className="text-white text-lg md:text-2xl font-medium leading-relaxed">
              To design meaningful apparel that empowers people to express their
              faith and identity boldly — with quality, intention, and purpose
              in every piece.
            </p>

            {/* Mission pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
              {[
                {
                  icon: <HiOutlineSparkles />,
                  title: "Intentional",
                  text: "Every design starts with meaning, not trends.",
                },
                {
                  icon: <FiHeart />,
                  title: "Faithful",
                  text: "Rooted in values that don't change with seasons.",
                },
                {
                  icon: <BsStars />,
                  title: "Bold",
                  text: "Made for people who aren't afraid to stand out.",
                },
              ].map((p) => (
                <div
                  key={p.title}
                  className="flex flex-col items-center gap-2 rounded-2xl bg-white/5 border border-white/10 p-5 text-center"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#C62835]/20 text-[#C62835] flex items-center justify-center">
                    {p.icon}
                  </div>
                  <p className="text-white font-semibold text-sm">
                    {p.title}
                  </p>
                  <p className="text-white/60 text-xs leading-relaxed">
                    {p.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      </div>
    </>
  );
};

export default AboutVisionMission;
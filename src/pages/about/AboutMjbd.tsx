"use client";

import { BsStars } from "react-icons/bs";
import { FiTarget, FiEye, FiHeart, FiAward, FiTrendingUp } from "react-icons/fi";

const VALUES = [
  {
    title: "Christ-Centredness",
    description: "Jesus remains at the heart of everything we represent.",
    icon: FiHeart,
  },
  {
    title: "Excellence",
    description:
      "We are committed to quality, creativity and professionalism.",
    icon: FiAward,
  },
  {
    title: "Impact",
    description:
      "We use fashion as a platform for positive influence and meaningful engagement.",
    icon: FiTrendingUp,
  },
];

const AboutMJBD = () => {
  return (
    <section className="w-full bg-white px-4 py-16 md:py-20 flex justify-center">
      <div className="w-full max-w-6xl">

        {/* ===== Intro: image + copy ===== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Visual */}
          {/* Visual */}
{/* Visual */}
{/* Visual */}
<div className="relative animate-[fadeInUp_0.8s_ease-out]">
  <div className="relative rounded-3xl overflow-hidden aspect-square bg-linear-to-br from-[#101F3C] to-[#1e3560] flex items-center justify-center shadow-2xl">
    {/* Replace with your own MJBD hoodie shot when ready */}
    <img
      src="https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1000&q=80"
      alt="Person wearing a hoodie with a Christian inscription"
      className="absolute inset-0 h-full w-full object-cover object-center"
    />
    <div className="absolute inset-0 bg-linear-to-t from-[#101F3C]/85 via-[#101F3C]/30 to-transparent" />
    <div className="absolute inset-0 opacity-[0.07] bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] bg-size-[20px_20px]" />

    <div className="relative text-center px-8 pb-8 self-end w-full">
      <BsStars className="text-[#C62835] text-5xl md:text-6xl mx-auto mb-3" />
      <p className="text-white font-bold text-2xl md:text-3xl tracking-wide">
        MJBD
      </p>
      <p className="text-white/50 text-[10px] md:text-xs tracking-[0.3em] uppercase mt-2">
        Faith · Identity · Style
      </p>
    </div>
  </div>
</div>

          {/* Copy */}
          <div className="animate-[fadeInUp_0.8s_ease-out_0.1s_both]">
            <p className="text-[#C62835] text-xs font-bold tracking-[0.3em] uppercase mb-3">
              About Us
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#101F3C] leading-tight mb-5">
              Making Jesus a <span className="text-[#C62835]">Big Deal</span>
            </h2>
            <div className="flex flex-col gap-4 text-[#101F3C]/60 text-base leading-relaxed">
              <p>
                <strong className="text-[#101F3C]">MJBD</strong>, an acronym
                for Making Jesus a Big Deal, is a Christ-centred fashion and
                lifestyle brand established to communicate the message, values
                and identity of Jesus Christ through creative, stylish and
                meaningful clothing.
              </p>
              <p>
                We believe fashion is more than an expression of personal
                style; it is also a powerful medium for communicating beliefs,
                values and identity. Through thoughtfully designed clothing and
                accessories, MJABD Clothing Line seeks to make the message of
                Jesus visible, relatable and fashionable across different
                generations and communities.
              </p>
              <p>
                Our brand combines contemporary fashion, creative expression
                and Christian values to produce clothing that inspires faith,
                promotes positive identity and encourages individuals to
                proudly express their relationship with Jesus Christ.
              </p>
              <p className="text-[#101F3C] font-medium">
                We are building more than a clothing business. We are building
                a brand, a culture and a movement that makes Jesus a big deal.
              </p>
            </div>
          </div>
        </div>

        {/* ===== Vision & Mission ===== */}
        <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <div className="rounded-3xl bg-[#101F3C] text-white p-8 md:p-10 shadow-xl animate-[fadeInUp_0.8s_ease-out_0.2s_both]">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C62835]">
                <FiEye className="text-white text-lg" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold">Our Vision</h3>
            </div>
            <p className="text-white/70 leading-relaxed">
              To become a globally recognised Christian fashion and lifestyle
              brand, inspiring people to express their faith and celebrate
              Jesus Christ through fashion and creative expression.
            </p>
          </div>

          <div className="rounded-3xl bg-[#F5F3EF] text-[#101F3C] p-8 md:p-10 shadow-xl animate-[fadeInUp_0.8s_ease-out_0.3s_both]">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C62835]">
                <FiTarget className="text-white text-lg" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold">Our Mission</h3>
            </div>
            <p className="text-[#101F3C]/70 leading-relaxed">
              To create high-quality, fashionable and meaningful clothing that
              glorifies Jesus Christ, communicates kingdom values and inspires
              individuals to make their faith visible through everyday
              lifestyle choices.
            </p>
          </div>
        </div>

        {/* ===== Core Values ===== */}
        <div className="mt-16 md:mt-24">
          <div className="text-center mb-10 md:mb-12">
            <p className="text-[#C62835] text-xs font-bold tracking-[0.3em] uppercase mb-3">
              What We Stand For
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#101F3C]">
              Our Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
            {VALUES.map((value, i) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="group rounded-3xl border border-[#101F3C]/10 bg-white p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#C62835]/30 hover:shadow-2xl animate-[fadeInUp_0.8s_ease-out_both]"
                  style={{ animationDelay: `${0.4 + i * 0.1}s` }}
                >
                  <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#101F3C]/5 text-[#101F3C] transition-colors duration-300 group-hover:bg-[#C62835]/10 group-hover:text-[#C62835]">
                    <Icon className="text-2xl" />
                  </div>
                  <h3 className="text-lg font-bold text-[#101F3C] mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-[#101F3C]/60 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutMJBD;
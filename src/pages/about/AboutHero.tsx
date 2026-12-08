"use client";

const AboutHero = () => {
  return (
    <section className="relative w-full bg-white px-4 pt-16 pb-12 md:pt-24 md:pb-16 flex flex-col items-center text-center overflow-hidden">
      <div className="absolute top-0 left-1/3 w-72 h-72 bg-[#C62835]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-3xl animate-[fadeInUp_0.8s_ease-out]">
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#C62835] mb-4">
          <span className="w-8 h-[2px] bg-[#C62835]" /> About MJBD
        </span>
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-[#101F3C] leading-tight mb-5">
          Wear Your Faith.
          <br />
          <span className="text-[#C62835]">Own Your Story.</span>
        </h1>
        <p className="text-[#101F3C]/60 text-base md:text-lg leading-relaxed">
          MJBD is more than clothing — it&apos;s a statement of who you are and
          what you stand for. Every piece is designed to carry meaning.
        </p>
      </div>
    </section>
  );
};

export default AboutHero;
"use client";

import { useState } from "react";
import { FaPaperPlane, FaCheckCircle } from "react-icons/fa";
import { HiOutlineUser, HiOutlineMail } from "react-icons/hi";

const Form = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in all fields before sending.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError(null);

    // TODO: replace with real API call:
    // fetch("/api/contact", { method: "POST", body: JSON.stringify({ name, email, message }) })

    setSent(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section id="message" className="w-full bg-gradient-to-br from-[#0b1528] via-[#101F3C] to-[#15274b] py-16 lg:py-24 px-4 flex justify-center relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-[#C62835]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 rounded-3xl overflow-hidden bg-white/5 border border-white/10 backdrop-blur-lg shadow-2xl animate-[fadeInUp_0.7s_ease-out]">

        {/* ===== Left — copy panel ===== */}
        <div className="hidden lg:flex flex-col justify-center gap-6 p-10 bg-gradient-to-br from-[#101F3C] to-[#0b1528] relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:20px_20px]" />
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#C62835] mb-4">
              <span className="w-8 h-[2px] bg-[#C62835]" /> Contact
            </span>
            <h2 className="text-4xl font-bold text-white leading-tight mb-4">
              Send us <br />
              <span className="text-[#C62835]">a message.</span>
            </h2>
            <p className="text-white/60 text-base leading-relaxed mb-8">
              We&apos;re ready to help you. Fill in the form and our team will
              get back to you within 24 hours.
            </p>
            <div className="flex flex-col gap-4 text-sm text-white/70">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
                  <HiOutlineMail className="text-[#C62835]" />
                </div>
                hello@mjbd.com
              </div>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
                  <HiOutlineUser className="text-[#C62835]" />
                </div>
                Mon–Fri · 9am–6pm
              </div>
            </div>
          </div>
        </div>

        {/* ===== Right — form ===== */}
        <div className="p-6 sm:p-10 lg:p-12 flex flex-col gap-6 text-white">
          {sent ? (
            /* Success state */
            <div className="flex flex-col items-center justify-center gap-4 py-16 text-center animate-[fadeInUp_0.5s_ease-out]">
              <div className="w-16 h-16 rounded-full bg-green-500/15 flex items-center justify-center">
                <FaCheckCircle className="text-green-400 text-4xl" />
              </div>
              <h3 className="text-2xl font-bold text-white">Message sent!</h3>
              <p className="text-white/60 text-sm max-w-xs">
                Thanks for reaching out — we&apos;ll get back to you as soon as
                possible.
              </p>
              <button
                onClick={() => setSent(false)}
                className="mt-2 text-[#C62835] font-semibold text-sm hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <>
              {/* Mobile heading */}
              <div className="lg:hidden">
                <h2 className="text-2xl font-bold text-white">
                  Send us a message
                </h2>
                <p className="text-white/60 text-sm mt-1">
                  We&apos;re ready to help you.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-white/80">
                    Full Name
                  </label>
                  <div className="relative">
                    <HiOutlineUser className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 text-lg" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Input your full name…"
                      className="w-full h-12 pl-11 pr-4 rounded-xl bg-white/5 border border-white/15 text-white text-sm outline-none focus:border-[#C62835] focus:ring-2 focus:ring-[#C62835]/30 transition-all duration-200 placeholder:text-white/30"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-white/80">
                    Email
                  </label>
                  <div className="relative">
                    <HiOutlineMail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 text-lg" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Input your email…"
                      className="w-full h-12 pl-11 pr-4 rounded-xl bg-white/5 border border-white/15 text-white text-sm outline-none focus:border-[#C62835] focus:ring-2 focus:ring-[#C62835]/30 transition-all duration-200 placeholder:text-white/30"
                    />
                  </div>
                </div>

                {/* Message (label fixed — was "Email" before) */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-white/80">
                    Message
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type your message here…"
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white text-sm outline-none focus:border-[#C62835] focus:ring-2 focus:ring-[#C62835]/30 transition-all duration-200 placeholder:text-white/30 resize-none"
                  />
                </div>

                {/* Error */}
                {error && (
                  <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-2 animate-[fadeIn_0.25s_ease-out]">
                    {error}
                  </p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  className="group w-full h-12 inline-flex items-center justify-center gap-2 bg-[#C62835] hover:bg-[#a81f2b] rounded-xl font-semibold text-sm text-white shadow-lg shadow-[#C62835]/30 hover:shadow-[#C62835]/50 transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.99]"
                >
                  Send Message
                  <FaPaperPlane className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default Form;
"use client";

import React, { useEffect, useRef, useState } from "react";
import { BiCheckCircle } from "react-icons/bi";
import { GrSend } from "react-icons/gr";
import emailjs from "@emailjs/browser";
import { HiOutlineUser, HiOutlineMail } from "react-icons/hi";

const Form: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const sectionRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  useEffect(() => {
    emailjs.init("idIM9_Nkpf7SoC93v");
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ORIGINAL EMAILJS FUNCTIONALITY
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const result = await emailjs.send(
        "service_ph6z9zs",
        "template_ff3acya",
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_email: "feoitechcomputerservices@gmail.com",
        }
      );

      if (result.text === "OK") {
        setIsSubmitted(true);
        setFormData({ name: "", email: "", message: "" });

        setTimeout(() => {
          setIsSubmitted(false);
        }, 5000);
      }
    } catch (err) {
      setError("Failed to send message. Please try again.");
      console.error("Email error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="message"
      ref={sectionRef}
      className="w-full bg-gradient-to-br from-[#0b1528] via-[#101F3C] to-[#15274b] py-16 lg:py-24 px-4 flex justify-center relative overflow-hidden"
    >
      {/* Decorative blobs */}
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-[#C62835]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div
        className={`relative w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 rounded-3xl overflow-hidden bg-white/5 border border-white/10 backdrop-blur-lg shadow-2xl transition-all duration-1000 ${
          isVisible
            ? "translate-y-0 opacity-100"
            : "translate-y-12 opacity-0"
        }`}
      >
        {/* LEFT — CONTACT INFORMATION */}
        <div className="hidden lg:flex flex-col justify-center gap-6 p-10 bg-gradient-to-br from-[#101F3C] to-[#0b1528] relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:20px_20px]" />

          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#C62835] mb-4">
              <span className="w-8 h-[2px] bg-[#C62835]" />
              Contact
            </span>

            <h2 className="text-4xl font-bold text-white leading-tight mb-4">
              Send us <br />
              <span className="text-[#C62835]">a message.</span>
            </h2>

            <p className="text-white/60 text-base leading-relaxed mb-8">
              We're ready to help you. Fill in the form and our team will
              get back to you within 24 hours.
            </p>

            <div className="flex flex-col gap-4 text-sm text-white/70">
              {/* EMAIL */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
                  <HiOutlineMail className="text-[#C62835]" />
                </div>
                info@mjbd.com.ng
              </div>

              {/* WORKING HOURS */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
                  <HiOutlineUser className="text-[#C62835]" />
                </div>
                Mon–Fri · 9am–6pm
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — FORM */}
        <div className="p-6 sm:p-10 lg:p-12 flex flex-col gap-6 text-white">
          {isSubmitted ? (
            /* ORIGINAL SUCCESS POPUP — UNCHANGED */
            <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
              <div className="w-16 h-16 rounded-full bg-green-500/15 flex items-center justify-center">
                <BiCheckCircle className="text-green-400 text-4xl" />
              </div>

              <h3 className="text-2xl font-bold text-white">
                Message Sent!
              </h3>

              <p className="text-white/60 text-sm max-w-xs">
                Thank you for reaching out. We'll get back to you within 24
                hours.
              </p>
            </div>
          ) : (
            <>
              {/* MOBILE HEADING */}
              <div className="lg:hidden">
                <h2 className="text-2xl font-bold text-white">
                  Send us a message
                </h2>

                <p className="text-white/60 text-sm mt-1">
                  We're ready to help you.
                </p>
              </div>

              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="flex flex-col gap-5"
              >
                {/* NAME */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-white/80">
                    Full Name
                  </label>

                  <div className="relative">
                    <HiOutlineUser className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 text-lg" />

                    <input
                      name="name"
                      type="name"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full h-12 pl-11 pr-4 rounded-xl bg-white/5 border border-white/15 text-white text-sm outline-none focus:border-[#C62835] focus:ring-2 focus:ring-[#C62835]/30 transition-all duration-200 placeholder:text-white/30"
                    />
                  </div>
                </div>

                {/* EMAIL */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-white/80">
                    Email
                  </label>

                  <div className="relative">
                    <HiOutlineMail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 text-lg" />

                    <input
                      name="email"
                      type="text"
                      placeholder="you@mail.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full h-12 pl-11 pr-4 rounded-xl bg-white/5 border border-white/15 text-white text-sm outline-none focus:border-[#C62835] focus:ring-2 focus:ring-[#C62835]/30 transition-all duration-200 placeholder:text-white/30"
                    />
                  </div>
                </div>

                {/* MESSAGE */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-white/80">
                    Message
                  </label>

                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Kindly let us know how we can help you"
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white text-sm outline-none focus:border-[#C62835] focus:ring-2 focus:ring-[#C62835]/30 transition-all duration-200 placeholder:text-white/30 resize-none"
                  />
                </div>

                {/* ERROR */}
                {error && (
                  <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-2">
                    {error}
                  </p>
                )}

                {/* SUBMIT BUTTON */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group w-full h-12 inline-flex items-center justify-center gap-2 bg-[#C62835] hover:bg-[#a81f2b] rounded-xl font-semibold text-sm text-white shadow-lg shadow-[#C62835]/30 hover:shadow-[#C62835]/50 transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      Send Message
                      <GrSend className="text-white" />
                    </>
                  )}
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

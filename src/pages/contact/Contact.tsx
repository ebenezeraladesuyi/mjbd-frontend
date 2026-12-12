"use client";

import { useState, useEffect, useRef } from "react";
import { FaWhatsapp, FaPaperPlane } from "react-icons/fa";
// import { FiInstagram } from "react-icons/fi";
import { 
          // MdOutlineMail, 
          MdClose 
        } from "react-icons/md";

type Message = {
  id: number;
  text: string;
  from: "bot" | "user";
};

const Contact = () => {
  /* ---------- chat state ---------- */
  const [showChat, setShowChat] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi 👋 How can we help you today? Ask us about orders, sizing, or custom designs.",
      from: "bot",
    },
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, showChat]);

  useEffect(() => {
    document.body.style.overflow = showChat ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showChat]);

  const send = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), text: trimmed, from: "user" },
    ]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          text: "Thanks for reaching out! A team member will reply shortly.",
          from: "bot",
        },
      ]);
    }, 800);
  };

  const handleKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") send();
  };

  /* ---------- cards ---------- */
  // const cards = [
  //   {
  //     title: "Email Us",
  //     desc: "Have questions about our products or orders? Send us an email.",
  //     action: "Send an email",
  //     icon: <MdOutlineMail />,
  //     href: "mailto:hello@yourbrand.com",
  //     onClick: undefined,
  //   },
  //   {
  //     title: "WhatsApp",
  //     desc: "Need quick assistance? Chat directly with our team.",
  //     action: "Chat with us",
  //     icon: <FaWhatsapp />,
  //     href: undefined,
  //     onClick: () => setShowChat(true),
  //   },
  //   {
  //     title: "Instagram",
  //     desc: "Discover new drops, collections and updates.",
  //     action: "Follow us",
  //     icon: <FiInstagram />,
  //     href: "https://instagram.com/yourbrand",
  //     onClick: undefined,
  //   },
  // ];

  return (
    <div className="w-full min-h-screen bg-linear-to-br from-[#0b1528] via-[#101F3C] to-[#15274b] flex flex-col items-center justify-center px-4 py-12 md:py-16 overflow-hidden">
      {/* Decorative top bar */}
      <div className="w-full max-w-5xl h-1 bg-linear-to-r from-transparent via-[#C62835] to-transparent mb-10 md:mb-16" />

      <div className="w-full max-w-5xl flex flex-col items-center text-center gap-6 md:gap-8">
        {/* "Contact us" pill */}
        <div className="flex items-center justify-center gap-3 md:gap-4 animate-[fadeInDown_0.8s_ease-out]">
          <span className="w-8 md:w-14 h-0.5 md:h-0.75 bg-[#C62835] rounded-full" />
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
        {/* <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 md:mt-6 animate-[fadeInUp_1.1s_ease-out_0.4s_both]">
          <a
            href="#message"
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
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>

          <a
            href="/shop"
            className="inline-flex items-center justify-center px-8 py-3.5 md:px-10 md:py-4 rounded-full border border-white/20 text-white font-semibold text-sm md:text-base hover:bg-white hover:text-[#101F3C] transition-all duration-300 hover:-translate-y-1"
          >
            View Collection
          </a>
        </div> */}

        {/* ===== Three cards (replaces old contact-info grid) ===== */}
        {/* <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12 md:mt-16">
          {cards.map((card, i) => {
            const Inner = (
              <div className="group h-full flex flex-col items-start gap-6 rounded-2xl bg-white p-7 md:p-8 text-left shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <div className="w-14 h-14 rounded-2xl bg-[#C62835]/10 text-[#C62835] flex items-center justify-center text-2xl transition-all duration-300 group-hover:bg-[#C62835] group-hover:text-white group-hover:scale-110">
                  {card.icon}
                </div>
                <div className="flex flex-col gap-2 flex-1">
                  <h3 className="text-xl md:text-2xl font-bold text-[#101F3C]">
                    {card.title}
                  </h3>
                  <p className="text-[#101F3C]/60 text-sm leading-relaxed">
                    {card.desc}
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 text-[#C62835] font-semibold text-sm">
                  {card.action}
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </div>
            );

            if (card.href) {
              return (
                <a
                  key={card.title}
                  href={card.href}
                  target={card.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    card.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="animate-[fadeInUp_0.7s_ease-out_both]"
                  style={{ animationDelay: `${0.55 + i * 0.1}s` }}
                >
                  {Inner}
                </a>
              );
            }
            return (
              <button
                key={card.title}
                onClick={card.onClick}
                className="text-left animate-[fadeInUp_0.7s_ease-out_both]"
                style={{ animationDelay: `${0.55 + i * 0.1}s` }}
              >
                {Inner}
              </button>
            );
          })}
        </div> */}
      </div>

      {/* ===== Chat popup ===== */}
      {showChat && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm sm:bg-transparent sm:backdrop-blur-0 flex items-end justify-center sm:justify-end sm:p-6 animate-[fadeIn_0.25s_ease-out]"
          onClick={() => setShowChat(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:w-95 h-[88vh] sm:h-140 bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-[slideUp_0.35s_cubic-bezier(0.16,1,0.3,1)]"
          >
            {/* Header */}
            <div className="bg-[#101F3C] text-white px-5 py-4 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center">
                    <FaWhatsapp className="text-xl" />
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-green-400 border-2 border-[#101F3C]" />
                </div>
                <div>
                  <p className="font-bold text-base leading-tight">
                    Support Team
                  </p>
                  <p className="text-[11px] text-white/60">
                    Online · replies in ~5 min
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowChat(false)}
                aria-label="Close chat"
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10 hover:rotate-90 transition-all duration-300"
              >
                <MdClose className="text-xl" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3 bg-slate-50">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${
                    m.from === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[78%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed animate-[popIn_0.25s_ease-out] ${
                      m.from === "user"
                        ? "bg-[#C62835] text-white rounded-br-sm"
                        : "bg-white text-[#101F3C] rounded-bl-sm shadow-sm"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="p-3 border-t border-slate-200 flex items-center gap-2 bg-white shrink-0">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Type a message…"
                className="flex-1 px-4 py-3 rounded-xl bg-slate-100 text-[#101F3C] text-sm outline-none focus:ring-2 focus:ring-[#C62835]/40 transition"
              />
              <button
                onClick={send}
                aria-label="Send message"
                className="w-11 h-11 shrink-0 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] text-white flex items-center justify-center transition-colors duration-200 active:scale-95"
              >
                <FaPaperPlane className="text-sm" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contact;
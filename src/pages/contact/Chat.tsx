"use client";

import { useEffect, useRef, useState } from "react";
import { FaPaperPlane } from "react-icons/fa";
import { MdClose } from "react-icons/md";
import { IoChatbubbleEllipsesOutline } from "react-icons/io5";
import { HiOutlineMail } from "react-icons/hi";
import { BsQuestionCircle } from "react-icons/bs";

type Message = {
  id: number;
  text: string;
  from: "bot" | "user";
};

const Chat = () => {
  const [show, setShow] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "No worries — it happens! 👋 What's the email you used at checkout? I'll send your track ID there.",
      from: "bot",
    },
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, show]);

  // Lock body scroll when open
  useEffect(() => {
    document.body.style.overflow = show ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [show]);

  const send = () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    // user message
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), text: trimmed, from: "user" },
    ]);
    setInput("");

    // TODO: swap for a real API call:
    // fetch("/api/recover-track-id", { method: "POST", body: JSON.stringify({ email: trimmed }) })

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          text: "Got it ✅ If an order exists for that email, we've sent the track ID to that inbox. Check spam if you don't see it.",
          from: "bot",
        },
      ]);
    }, 700);
  };

  const handleKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") send();
  };

  return (
    <section className="w-full bg-gradient-to-br from-[#0b1528] via-[#101F3C] to-[#15274b] py-16 lg:py-24 px-4 flex justify-center">
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left — short message */}
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#C62835] mb-4">
            <span className="w-8 h-[2px] bg-[#C62835]" /> Lost your track ID?
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-4">
            Forgot your track ID?
          </h2>
          <p className="text-white/60 text-base md:text-lg leading-relaxed">
            It happens. We&apos;ll help you get it back in a few seconds.
          </p>
        </div>

        {/* Right — card that opens the chat popup */}
        <div className="rounded-3xl bg-white p-6 md:p-8 shadow-2xl flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-[#C62835]/10 flex items-center justify-center">
              <BsQuestionCircle className="text-[#C62835] text-xl" />
            </div>
            <div>
              <p className="text-[#101F3C] font-bold leading-tight">
                Recover your track ID
              </p>
              <p className="text-[#101F3C]/50 text-xs">
                We&apos;ll ask for your email
              </p>
            </div>
          </div>

          <p className="text-[#101F3C]/70 text-sm leading-relaxed">
            Click below and our assistant will ask for the email you used at
            checkout — then send your track ID straight to that inbox.
          </p>

          <button
            onClick={() => setShow(true)}
            className="group inline-flex items-center justify-center gap-2 bg-[#C62835] hover:bg-[#a81f2b] text-white font-semibold px-6 py-3 rounded-full shadow-lg shadow-[#C62835]/30 hover:shadow-[#C62835]/50 transition-all duration-300 hover:-translate-y-0.5"
          >
            <IoChatbubbleEllipsesOutline className="text-lg" />
            Recover my track ID
            <FaPaperPlane className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      {/* ===== Chat popup — opens first, then asks for email ===== */}
      {show && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm sm:bg-transparent sm:backdrop-blur-0 flex items-end justify-center sm:justify-end sm:p-6 animate-[fadeIn_0.25s_ease-out]"
          onClick={() => setShow(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:w-[380px] h-[70vh] sm:h-[500px] bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-[slideUp_0.35s_cubic-bezier(0.16,1,0.3,1)]"
          >
            {/* Header */}
            <div className="bg-[#101F3C] text-white px-5 py-4 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#C62835] flex items-center justify-center">
                  <HiOutlineMail className="text-lg" />
                </div>
                <div>
                  <p className="font-bold text-base leading-tight">
                    Track ID Recovery
                  </p>
                  <p className="text-[11px] text-white/60">
                    We&apos;ll help you find it
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShow(false)}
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
                type="email"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Enter your email…"
                className="flex-1 px-4 py-3 rounded-xl bg-slate-100 text-[#101F3C] text-sm outline-none focus:ring-2 focus:ring-[#C62835]/40 transition"
              />
              <button
                onClick={send}
                aria-label="Send"
                className="w-11 h-11 shrink-0 rounded-xl bg-[#C62835] hover:bg-[#a81f2b] text-white flex items-center justify-center transition-colors duration-200 active:scale-95"
              >
                <FaPaperPlane className="text-sm" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Chat;
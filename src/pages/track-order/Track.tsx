import { Link } from "react-router-dom";
import { MdOutlineCancel } from "react-icons/md";
import { useState } from "react";
import { createPortal } from "react-dom";
import { trackOrderApi } from "../../Utils/api";
// import api from "../../Utils/api";

/* ---------- Types matching the backend Track response ---------- */
interface StatusEvent {
  status: string;
  at: string;
  note?: string;
}

interface OrderItem {
  productName: string;
  category: string;
  color: string;
  size: string;
  quantity: number;
  placement: "Front" | "Back" | "FrontAndBack";
  frontInscription?: string;
  backInscription?: string;
  lineTotal: number;
}

interface TrackedOrder {
  orderId: string;
  status: string;
  statusHistory: StatusEvent[];
  customer: { name: string; country: string; state?: string };
  items: OrderItem[];
  total: number;
  placedAt: string;
}

const STATUS_FLOW = [
  "Order Placed",
  "In Production",
  "Ready For Delivery",
  "In Transit",
  "Delivered",
];

const formatNGN = (n: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(n);

const formatDate = (iso: string) =>
  new Date(iso).toLocaleString("en-NG", {
    dateStyle: "medium",
    timeStyle: "short",
  });

export default function Track() {
  const [show, setShow] = useState(false);
  const [trackingId, setTrackingId] = useState("");
  const [order, setOrder] = useState<TrackedOrder | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // const handleTrack = async () => {
  //   const id = trackingId.trim();
  //   if (!id) {
  //     setError("Please enter your Order ID");
  //     return;
  //   }

  //   setError(null);
  //   setLoading(true);
  //   setOrder(null);

  //   try {
  //     const { data } = await 
  //     // api.
  //     get(`http://localhost:5000/api/track/${id}/track-order`);
  //     if (data?.success) {
  //       setOrder(data);
  //       setShow(true);
  //     } else {
  //       console.log(data?.message)
  //       setError(data?.message ?? "Order not found");
  //     }
  //   } catch (err: any) {
  //     setError(
  //       err?.response?.data?.message ??
  //         "Order not found or not yet paid. Please check your Order ID."
  //     );
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleTrack = async () => {
  const id = trackingId.trim();
  if (!id) {
    setError("Please enter your Order ID");
    return;
  }

  setError(null);
  setLoading(true);
  setOrder(null);

  try {
    const data = await trackOrderApi(id);
    if (data?.success) {
      setOrder(data);
      setShow(true);
    } else {
      setError(data?.message ?? "Order not found");
    }
  } catch (err: any) {
    setError(
      err?.response?.data?.message ??
        "Order not found or not yet paid. Please check your Order ID."
    );
  } finally {
    setLoading(false);
  }
};

  const currentStepIndex = order
    ? STATUS_FLOW.indexOf(order.status)
    : -1;

  return (
    <section className="relative min-h-[calc(100vh-5rem)] w-full bg-[#FFFFFF]">
      <div className="flex w-full justify-center">
        <div className="w-[90%] py-12 sm:py-16 lg:py-20">
          <div className="flex flex-col-reverse items-center gap-12 md:flex-row md:gap-10 lg:gap-16">
            {/* ================= LEFT: COPY ================= */}
            <div className="relative z-10 order-2 w-full md:w-1/2 lg:order-1">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-[#09032F]/50" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#09032F]/70 sm:text-xs">
                  Live Tracking
                </span>
              </div>
              <h1 className="text-5xl font-black leading-[0.95] tracking-tight text-[#09032F] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
                Track Your
                <br />
                <span className="relative inline-block">
                  <span className="relative z-10 text-[#09032F]/40">
                    Order.
                  </span>
                  <span className="absolute -bottom-1 left-0 z-0 h-3 w-full bg-[#ED3237]/20 sm:h-4" />
                </span>
              </h1>
              <p className="mt-6 max-w-md text-base leading-relaxed text-[#09032F]/70 sm:text-lg">
                Enter your Order ID to see real-time updates on your MJBD order
                — from production to delivery. Stay informed, never miss a
                drop.
              </p>
            </div>

            {/* ================= RIGHT: INPUT ================= */}
            <div className="relative order-1 flex w-full flex-col items-center justify-center md:order-2 md:w-1/2">
              <div className="w-full max-w-md rounded-3xl border border-[#09032F]/10 bg-white p-6 shadow-[0_20px_60px_-25px_rgba(9,3,47,0.25)] sm:p-8">
                <label
                  htmlFor="trackingId"
                  className="mb-2 block text-[11px] font-bold uppercase tracking-[0.25em] text-[#09032F]/60"
                >
                  Order ID
                </label>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    id="trackingId"
                    type="text"
                    value={trackingId}
                    onChange={(e) => {
                      setTrackingId(e.target.value);
                      if (error) setError(null);
                    }}
                    onKeyDown={(e) => e.key === "Enter" && handleTrack()}
                    placeholder="Input Your Order ID i.e. MJBD-2026-482913"
                    className="h-11 w-full flex-1 rounded-md border border-[#09032F]/15 bg-[#09032F]/5 px-5 text-sm font-medium text-[#09032F] placeholder:text-[#09032F]/35 focus:border-[#09032F] focus:bg-white focus:outline-none transition-colors"
                  />
                  <button
                    onClick={handleTrack}
                    disabled={loading}
                    className="group relative h-11 overflow-hidden rounded-md bg-[#09032F] px-6 text-sm font-bold uppercase tracking-wider text-[#FFFFFF] transition-all duration-300 hover:shadow-[0_10px_30px_-10px_rgba(9,3,47,0.6)] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {loading ? (
                        <>
                          <svg
                            className="h-4 w-4 animate-spin"
                            viewBox="0 0 24 24"
                            fill="none"
                          >
                            <circle
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="3"
                              className="opacity-25"
                            />
                            <path
                              d="M4 12a8 8 0 018-8"
                              stroke="currentColor"
                              strokeWidth="3"
                              strokeLinecap="round"
                            />
                          </svg>
                          Tracking…
                        </>
                      ) : (
                        "Track"
                      )}
                    </span>
                    <span className="absolute inset-0 -translate-x-full bg-[#09032F]/85 transition-transform duration-300 group-hover:translate-x-0" />
                  </button>
                </div>

                {error && (
                  <p className="mt-3 text-xs font-medium text-[#ED3237]">
                    {error}
                  </p>
                )}

                <p className="mt-5 text-xs text-[#09032F]/60">
                  Forgot your Order ID?{" "}
                  <Link
                    to="/contact"
                    className="font-bold text-[#ED3237] hover:underline"
                  >
                    Contact Us
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= MODAL ================= */}
      {show &&
        order &&
        createPortal(
          <div
            className="fixed inset-0 z-9999 flex items-center justify-center bg-[#09032F]/40 p-4 backdrop-blur-sm"
            onClick={() => setShow(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between bg-[#09032F] px-6 py-5 sm:px-8">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/50">
                    Order
                  </p>
                  <h3 className="text-lg font-black text-white sm:text-xl">
                    {order.orderId}
                  </h3>
                </div>
                <button
                  onClick={() => setShow(false)}
                  aria-label="Close"
                  className="rounded-full p-1 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <MdOutlineCancel className="text-3xl" />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto p-6 sm:p-8">
                {/* Status timeline */}
                <div className="mb-8">
                  <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.25em] text-[#09032F]/50">
                    Progress
                  </p>
                  <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                    {/* Connector line (desktop) */}
                    <div className="pointer-events-none absolute left-0 right-0 top-4 hidden h-0.5 bg-[#09032F]/10 sm:block" />
                    <div
                      className="pointer-events-none absolute left-0 top-4 hidden h-0.5 bg-[#ED3237] transition-all duration-700 sm:block"
                      style={{
                        width:
                          currentStepIndex >= 0
                            ? `${(currentStepIndex / (STATUS_FLOW.length - 1)) * 100}%`
                            : "0%",
                      }}
                    />
                    {STATUS_FLOW.map((step, i) => {
                      const done = i <= currentStepIndex;
                      const active = i === currentStepIndex;
                      return (
                        <div
                          key={step}
                          className="relative z-10 flex items-start gap-3 sm:flex-1 sm:flex-col sm:items-center sm:gap-2 sm:text-center"
                        >
                          <div
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                              active
                                ? "border-[#ED3237] bg-[#ED3237] text-white"
                                : done
                                ? "border-[#09032F] bg-[#09032F] text-white"
                                : "border-[#09032F]/15 bg-white text-[#09032F]/40"
                            }`}
                          >
                            {done ? (
                              <svg
                                className="h-4 w-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                strokeWidth={3}
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                            ) : (
                              <span className="text-[10px] font-bold">
                                {i + 1}
                              </span>
                            )}
                          </div>
                          <div>
                            <p
                              className={`text-[11px] font-bold leading-tight sm:text-xs ${
                                active
                                  ? "text-[#ED3237]"
                                  : done
                                  ? "text-[#09032F]"
                                  : "text-[#09032F]/40"
                              }`}
                            >
                              {step}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Two-column details */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {/* Left: items */}
                  <div>
                    <h4 className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-[#09032F]/50">
                      Items
                    </h4>
                    <div className="flex flex-col gap-3">
                      {order.items.map((item, i) => (
                        <div
                          key={i}
                          className="rounded-2xl border border-[#09032F]/10 bg-[#09032F]/2 p-4"
                        >
                          <div className="mb-2 flex items-start justify-between gap-2">
                            <p className="font-bold text-[#09032F]">
                              {item.productName}
                            </p>
                            <p className="whitespace-nowrap font-black text-[#09032F]">
                              {formatNGN(order.total)}
                            </p>
                          </div>
                          <p className="text-xs text-[#09032F]/60">
                            {item.color} · {item.size} · <span className="font-bold">Qty</span> {item.quantity}
                          </p>
                          <p className="mt-1 text-xs text-[#09032F]/60">
                            Placement:{" "}
                            <span className="font-semibold text-[#09032F]">
                              {item.placement === "FrontAndBack"
                                ? "Front & Back"
                                : item.placement}
                            </span>
                          </p>
                          {item.frontInscription && (
                            <p className="mt-1 text-xs text-[#09032F]/70">
                              <span className="font-bold text-[#ED3237]">
                                Front:
                              </span>{" "}
                              &ldquo;{item.frontInscription}&rdquo;
                            </p>
                          )}
                          {item.backInscription && (
                            <p className="mt-1 text-xs text-[#09032F]/70">
                              <span className="font-bold text-[#ED3237]">
                                Back:
                              </span>{" "}
                              &ldquo;{item.backInscription}&rdquo;
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: tracking + summary */}
                  <div>
                    <h4 className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-[#09032F]/50">
                      Tracking
                    </h4>
                    <div className="rounded-2xl bg-[#09032F] p-5 text-white">
                      <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/50">
                        Current Status
                      </p>
                      <p className="mt-1 text-xl font-black">{order.status}</p>
                      <div className="mt-3 h-0.5 w-10 bg-[#ED3237]" />
                      <p className="mt-3 text-xs text-white/60">
                        Placed {formatDate(order.placedAt)}
                      </p>
                    </div>

                    <div className="mt-4 rounded-2xl border border-[#09032F]/10 p-5">
                      <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#09032F]/50">
                        Order Total
                      </p>
                      <p className="mt-1 text-2xl font-black text-[#09032F]">
                        {formatNGN(order.total)}
                      </p>
                      <p className="mt-2 text-xs text-[#09032F]/60">
                        Ship to {order.customer.name} ·{" "}
                        {order.customer.state
                          ? `${order.customer.state}, `
                          : ""}
                        {order.customer.country}
                      </p>
                    </div>

                    <h4 className="mb-3 mt-6 text-[11px] font-bold uppercase tracking-[0.25em] text-[#09032F]/50">
                      History
                    </h4>
                    <ul className="flex flex-col gap-2">
                      {order.statusHistory.map((h, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-xs text-[#09032F]/70"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ED3237]" />
                          <div>
                            <p className="font-bold text-[#09032F]">
                              {h.status}
                            </p>
                            <p className="text-[#09032F]/50">
                              {formatDate(h.at)}
                              {h.note ? ` — ${h.note}` : ""}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="border-t border-[#09032F]/10 px-6 py-4 sm:px-8">
                <button
                  onClick={() => setShow(false)}
                  className="w-full rounded-full bg-[#09032F] py-3 text-sm font-bold uppercase tracking-wider text-white transition-all hover:bg-[#09032F]/90 sm:w-auto sm:px-8"
                >
                  Close
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
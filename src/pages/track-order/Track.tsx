import { Link } from "react-router-dom";
import { MdOutlineCancel } from "react-icons/md";
import { useState } from "react";
import { createPortal } from "react-dom";

export default function Track() {
  const [show, setShow] = useState(false);
  const [trackingId, setTrackingId] = useState("");

  const dropdown = () => {
    setShow((prev) => !prev);
  };

  return (
    <section className="relative h-[99%] w-full bg-[#FFFFFF]">
      <div className="flex w-full justify-center">
        <div className="w-[90%] py-12 sm:py-16 lg:py-20">
          <div className="flex flex-col-reverse md:flex-row items-center gap-10 lg:gap-16">
            {/* ================= LEFT: COPY ================= */}
            <div className="relative w-full md:w-1/2 z-10 order-2 lg:order-1 flex items-center justify-center">
              <div>
                <h1 className="text-5xl font-black leading-[0.95] tracking-tight text-[#09032F] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
                  Track Your
                  <br />
                  <span className="relative inline-block">
                    <span className="relative text-[#09032F]/40 z-10">
                      Order.
                    </span>
                    <span className="absolute -bottom-1 left-0 z-0 h-3 w-full bg-[#ED3237]/20 sm:h-4" />
                  </span>
                </h1>
                <p className="mt-6 max-w-md text-base leading-relaxed text-[#09032F]/70 sm:text-lg">
                  Track your order with ease using our convenient tracking
                  feature. Simply enter your tracking ID below to get real-time
                  updates on the status of your shipment. Stay informed and
                  never miss a delivery again!
                </p>
              </div>
            </div>

            {/* ================= RIGHT: INPUT ================= */}
            <div className="relative w-full md:w-1/2 flex flex-col items-center justify-center lg:order-2">
              <div className="flex items-center justify-center gap-4">
                <input
                  type="text"
                  value={trackingId}
                  onChange={(e) => setTrackingId(e.target.value)}
                  placeholder="Input your Tracking ID"
                  className="h-8 w-60 border-b-[#09032F] border-b-2 placeholder:font-bold text-[10px] placeholder:text-[#09032F]/40 focus:outline-none sm:h-8 sm:w-60 sm:text-[12px] md:h-8 md:w-60 md:text-[14px] lg:h-8 lg:w-60 lg:text-[20px] lg:font-bold"
                />
                <button
                  onClick={dropdown}
                  className="h-12 w-20 border-[#09032F] border-2 rounded-full bg-[#09032F] text-[10px] font-bold text-[#FFFFFF] transition-all duration-1000 hover:bg-[#FFFFFF] hover:text-[#09032F] hover:shadow-[0_20px_40px_-20px_rgba(9,3,47,0.6)] sm:h-8 sm:w-20 sm:text-[12px] md:h-8 md:w-20 md:text-[14px] lg:h-12 lg:w-30 lg:text-[16px]"
                >
                  Track
                </button>
              </div>
              <p className="mt-4 text-sm text-[#09032F]/70">
                Forgot your tracking ID?{" "}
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

      {show &&
        createPortal(
          <div className="fixed inset-0 z-9999 flex justify-center items-center backdrop-blur-sm bg-black/20">
            <div className="w-[85%] h-[85%] mx-4 rounded-2xl bg-white overflow-hidden shadow-2xl">
              {/* Header */}
              <div className="w-full text-white h-24 rounded-t-2xl bg-[#101F3C] flex justify-between items-center px-5">
                <div className="flex gap-2 font-bold text-2xl lg:text-3xl">
                  Track Order
                </div>
                <button
                  onClick={() => setShow(false)}
                  aria-label="Close"
                  className="cursor-pointer"
                >
                  <MdOutlineCancel className="font-bold text-3xl lg:text-5xl" />
                </button>
              </div>
              {/* Order-Details */}
              <div className="h-[calc(100%-96px)] w-full flex flex-col lg:flex-row">
                {/* Left Column */}
                <div className="h-full w-full lg:w-1/2 min-w-0 p-0 lg:p-10 flex gap-10 lg:gap-12 overflow-y-auto bg-white">
                  <h2 className="text-xl font-bold text-[#09032F]">
                    Order Details:
                  </h2>
                  <div className="flex flex-col gap-3 lg:gap-3">
                    <p className="text-[#09032F] leading-relaxed">
                      <span className="font-bold text-[#ED3237]">
                        Tracking ID:
                      </span>{" "}
                      {trackingId}
                    </p>
                    <p className="text-[#09032F] leading-relaxed">
                      <span className="font-bold text-[#ED3237]">
                        Clothing Item:
                      </span>{" "}
                      T-Shirt
                    </p>
                    <p className="text-[#09032F] leading-relaxed">
                      <span className="font-bold text-[#ED3237]">Size:</span>{" "}
                      Medium
                    </p>
                    <p className="text-[#09032F] leading-relaxed">
                      <span className="font-bold text-[#ED3237]">Color:</span>{" "}
                      Blue
                    </p>
                    <p className="text-[#09032F] leading-relaxed">
                      <span className="font-bold text-[#ED3237]">
                        Inscription:
                      </span>{" "}
                      "Making Jesus A Big Deal"
                    </p>
                    <p className="text-[#09032F] leading-relaxed">
                      <span className="font-bold text-[#ED3237]">
                        Customization:
                      </span>{" "}
                      Front Only
                    </p>
                    <p className="text-[#09032F] leading-relaxed">
                      <span className="font-bold text-[#ED3237]">
                        Quantity:
                      </span>{" "}
                      2
                    </p>
                    <p className="text-[#09032F] leading-relaxed">
                      <span className="font-bold text-[#ED3237]">
                        Delivery Address:
                      </span>{" "}
                      Adebayo Road, Ado-Ekiti, Ekiti-State
                    </p>
                    <p className="text-[#09032F] leading-relaxed">
                      <span className="font-bold text-[#ED3237]">Price:</span>{" "}
                      <span className="text-[#09032F] font-semibold">
                        #20,000.00
                      </span>
                    </p>
                  </div>
                </div>

                {/* Right Column */}
                <div className="h-full w-full lg:w-1/2 min-w-0 p-0 lg:p-10 flex flex-col gap-10 lg:gap-12 overflow-y-auto bg-white">
                  <h2 className="text-xl font-bold text-[#09032F]">
                    Tracking Information:
                  </h2>
                  <div className="flex flex-col gap-3 lg:gap-3">
                    <p className="text-[#09032F] leading-relaxed">
                      <span className="font-bold text-[#ED3237]">
                        Current Status:
                      </span>{" "}
                      In Transit
                    </p>
                    <p className="text-[#09032F] leading-relaxed">
                      <span className="font-bold text-[#ED3237]">
                        Estimated Delivery:
                      </span>{" "}
                      5-7 Business Days
                    </p>
                    <p className="text-[#09032F] leading-relaxed">
                      <span className="font-bold text-[#ED3237]">
                        Last Updated:
                      </span>{" "}
                      2023-10-15 14:30:00
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}

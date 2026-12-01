import { useState, useMemo, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { BsQuestionCircleFill } from "react-icons/bs";
import { CiCreditCard1, CiLocationOn, CiMail } from "react-icons/ci";
import { FaArrowRightLong } from "react-icons/fa6";
import { IoPersonOutline } from "react-icons/io5";
import { PiPhoneThin } from "react-icons/pi";
import { IoIosLock, IoIosCheckmarkCircle } from "react-icons/io";
import { RiBankFill } from "react-icons/ri";
import { HiOutlineDevicePhoneMobile } from "react-icons/hi2";
import { TbDeviceMobileDollar } from "react-icons/tb";
import { GiConfirmed } from "react-icons/gi";
import { MdOutlineContentCopy } from "react-icons/md";
import logo from "../../assets/shop/Paysta.png";

/* ================= Types ================= */

type Step = 1 | 2 | 3;

type OrderNavState = {
  total?: number;
} | null;

/* ================= Constants ================= */

const STEPS = [
  { id: 1, label: "Shipping" },
  { id: 2, label: "Payment" },
  { id: 3, label: "Confirmation" },
] as const;

const PAYMENT_METHODS = [
  { id: "card", label: "Card", icon: CiCreditCard1 },
  { id: "bank", label: "Bank Transfer", icon: RiBankFill },
  { id: "ussd", label: "USSD", icon: HiOutlineDevicePhoneMobile },
  { id: "mobile", label: "Mobile Money", icon: TbDeviceMobileDollar },
] as const;

const DEFAULT_TOTAL = 12000;
const STORAGE_KEY = "orderTotal";

/** Read the order total from router state, then localStorage, then default. */
const resolveTotal = (state: OrderNavState): number => {
  if (state?.total && Number.isFinite(state.total)) return state.total;

  const raw = localStorage.getItem(STORAGE_KEY);
  const stored = Number(raw);
  if (raw !== null && Number.isFinite(stored) && stored > 0) return stored;

  return DEFAULT_TOTAL;
};

/* ================= Component ================= */

const ShippingAddress = () => {
  const location = useLocation();
  const total = useMemo(
    () => resolveTotal(location.state as OrderNavState),
    [location.state]
  );

  const [step, setStep] = useState<Step>(1);
  const [showConfirm, setShowConfirm] = useState(false);

  // shipping form
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  // payment
  const [method, setMethod] = useState<string>("card");
  const [isPaying, setIsPaying] = useState(false);

  // order confirmation
  const [orderId, setOrderId] = useState("");
  const [copied, setCopied] = useState(false);

  const update = (key: keyof typeof form, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = "Full name is required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email";
    if (!/^[0-9+\-\s]{7,15}$/.test(form.phone))
      next.phone = "Enter a valid phone number";
    if (!form.address.trim()) next.address = "Address is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handlePayNow = () => {
    if (!validate()) return;
    setShowConfirm(true);
  };

  const handleConfirmYes = () => {
    setShowConfirm(false);
    setStep(2);
  };

  const handlePayment = () => {
    setIsPaying(true);
    // Mock payment — swap this with the real backend call later
    setTimeout(() => {
      const id = `ORD-${Date.now().toString(36).toUpperCase()}-${Math.floor(
        Math.random() * 9000 + 1000
      )}`;
      setOrderId(id);
      setIsPaying(false);
      setStep(3);
    }, 1800);
  };

  const copyOrderId = async () => {
    if (!orderId) return;
    try {
      await navigator.clipboard.writeText(orderId);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // fallback for older browsers
      const el = document.createElement("textarea");
      el.value = orderId;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  // step transitions
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step]);

  const formattedTotal = useMemo(
    () => `₦${total.toLocaleString()}`,
    [total]
  );

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
      <div className="mx-auto max-w-3xl">
        {/* ================= STEPPER ================= */}
        <div className="mb-8 flex items-center justify-between gap-2">
          {STEPS.map((s, i) => {
            const isDone = step > s.id;
            const isActive = step === s.id;
            return (
              <div key={s.id} className="flex flex-1 items-center">
                <div className="flex flex-col items-center gap-1">
                  <div
                    className={[
                      "flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold transition-all duration-300",
                      isDone
                        ? "bg-green-600 text-white"
                        : isActive
                        ? "bg-[#010738] text-white shadow-lg ring-4 ring-[#010738]/20"
                        : "bg-white text-slate-400 border border-slate-200",
                    ].join(" ")}
                  >
                    {isDone ? <IoIosCheckmarkCircle className="h-5 w-5" /> : s.id}
                  </div>
                  <span
                    className={[
                      "text-xs font-semibold transition-colors",
                      isActive || isDone ? "text-[#010738]" : "text-slate-400",
                    ].join(" ")}
                  >
                    {s.label}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div
                    className={[
                      "mx-2 h-1 flex-1 rounded-full transition-colors duration-500",
                      step > s.id ? "bg-green-600" : "bg-slate-200",
                    ].join(" ")}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* ================= STEP 1: SHIPPING ================= */}
        {step === 1 && (
          <div className="animate-[slideUp_0.35s_ease]">
            <h1 className="mb-8 text-center text-[30px] font-bold text-[#010738] md:text-[40px]">
              Shipping <span className="text-[#F1040B]">Address</span>
            </h1>

            <div className="flex flex-col gap-5">
              <Field
                icon={<IoPersonOutline />}
                label="Full Name"
                placeholder="Enter your full name"
                value={form.name}
                onChange={(v) => update("name", v)}
                error={errors.name}
              />
              <Field
                icon={<CiMail />}
                label="Email Address"
                type="email"
                placeholder="you@mail.com"
                value={form.email}
                onChange={(v) => update("email", v)}
                error={errors.email}
              />
              <Field
                icon={<PiPhoneThin />}
                label="Phone Number"
                type="tel"
                placeholder="090***000**"
                value={form.phone}
                onChange={(v) => update("phone", v)}
                error={errors.phone}
              />
              <Field
                icon={<CiLocationOn />}
                label="Address"
                placeholder="Enter your complete address"
                value={form.address}
                onChange={(v) => update("address", v)}
                error={errors.address}
              />

              <button
                onClick={handlePayNow}
                className="mt-2 flex h-12 w-full items-center justify-center gap-3 rounded-xl bg-[#F1040B] text-[18px] font-bold text-white transition-all duration-300 hover:bg-[#c5030a] active:scale-[0.99]"
              >
                Pay Now <FaArrowRightLong />
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 2: PAYMENT ================= */}
        {step === 2 && (
          <div className="animate-[slideUp_0.35s_ease]">
            <div className="overflow-hidden rounded-2xl bg-white shadow-lg">
              {/* Paystack header */}
              <div className="flex items-center justify-between border-b border-[#DBE0F3] px-4 py-3">
                <div className="flex items-center gap-2">
                  <img src={logo} alt="Paystack" className="h-8 w-8 object-contain" />
                  <span className="font-bold text-[#010738]">Paystack</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <IoIosLock />
                  <span>Secured by Paystack</span>
                </div>
              </div>

              <div className="flex flex-col md:flex-row">
                {/* payment details */}
                <div className="flex flex-col items-center justify-center border-b border-[#DBE0F3] p-6 md:w-1/2 md:border-b-0 md:border-r">
                  <h2 className="mb-6 text-xl font-bold text-[#010738]">
                    Payment Details
                  </h2>
                  <p className="text-sm text-slate-500">Total Amount</p>
                  <p className="mt-2 text-3xl font-extrabold text-[#010738]">
                    {formattedTotal}
                  </p>
                  <div className="mt-6 w-full rounded-lg bg-slate-50 p-3 text-xs text-slate-500">
                    <p className="flex justify-between">
                      <span>Name</span>
                      <span className="font-semibold text-[#010738]">
                        {form.name || "—"}
                      </span>
                    </p>
                    <p className="mt-1 flex justify-between">
                      <span>Email</span>
                      <span className="font-semibold text-[#010738]">
                        {form.email || "—"}
                      </span>
                    </p>
                  </div>
                </div>

                {/* payment method */}
                <div className="p-6 md:w-1/2">
                  <h2 className="mb-5 text-center text-xl font-bold text-[#010738]">
                    Select Payment Method
                  </h2>
                  <div className="flex flex-col gap-3">
                    {PAYMENT_METHODS.map(({ id, label, icon: Icon }) => (
                      <label
                        key={id}
                        className={[
                          "flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 transition-all",
                          method === id
                            ? "border-[#5592DA] bg-[#5592DA]/5"
                            : "border-[#000737]/30 hover:border-[#5592DA]",
                        ].join(" ")}
                      >
                        <input
                          type="radio"
                          name="payment"
                          checked={method === id}
                          onChange={() => setMethod(id)}
                          className="accent-[#5592DA]"
                        />
                        <Icon className="text-2xl text-[#010738]" />
                        <span className="text-sm font-medium text-[#010738]">
                          {label}
                        </span>
                      </label>
                    ))}

                    <button
                      onClick={handlePayment}
                      disabled={isPaying}
                      className="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#5592DA] font-bold text-white transition-all hover:bg-[#3a7bc4] disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {isPaying ? (
                        <>
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                          Processing…
                        </>
                      ) : (
                        <>
                          Pay Now <FaArrowRightLong />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= STEP 3: CONFIRMATION ================= */}
        {step === 3 && (
          <div className="animate-[slideUp_0.35s_ease]">
            <div className="flex flex-col items-center rounded-2xl bg-white p-6 shadow-lg md:p-8">
              <GiConfirmed className="text-6xl text-green-700" />
              <h1 className="mt-4 text-2xl font-bold text-black md:text-3xl">
                Order Confirmed
              </h1>
              <p className="mt-2 max-w-md text-center text-sm text-slate-600">
                Thank you for your purchase. Your order has been successfully placed.
              </p>

              {/* order id + copy */}
              <div className="mt-6 flex w-full max-w-sm items-center justify-between gap-3 rounded-xl border border-green-700 bg-green-50 p-3">
                <div className="min-w-0">
                  <p className="text-xs text-green-800">Order ID</p>
                  <p className="truncate font-mono text-sm font-bold text-[#010738]">
                    {orderId}
                  </p>
                </div>
                <button
                  onClick={copyOrderId}
                  className={[
                    "flex h-9 shrink-0 items-center gap-1.5 rounded-lg px-3 text-xs font-bold text-white transition-all",
                    copied ? "bg-green-600" : "bg-[#000737] hover:bg-[#010738]",
                  ].join(" ")}
                >
                  {copied ? (
                    <>
                      <IoIosCheckmarkCircle className="h-4 w-4" /> Copied
                    </>
                  ) : (
                    <>
                      <MdOutlineContentCopy className="h-4 w-4" /> Copy
                    </>
                  )}
                </button>
              </div>

              <p className="mt-3 text-xs text-slate-500">
                Please keep this Order ID for future reference.
              </p>

              <div className="mt-5 w-full rounded-lg bg-blue-50 p-3 text-center text-xs text-[#010738]">
                If you lose your Order ID, you can contact us for assistance.
              </div>

              <button className="mt-6 flex h-11 w-full max-w-sm items-center justify-center gap-2 rounded-xl bg-[#000737] font-bold text-white transition-all hover:bg-white hover:text-[#000737] hover:ring-1 hover:ring-[#000737]">
                Contact the Organization <FaArrowRightLong />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ================= CONFIRM MODAL ================= */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm animate-[fadeIn_0.2s_ease]">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl animate-[popIn_0.25s_ease]">
            <BsQuestionCircleFill className="mx-auto text-5xl text-[#010738]" />
            <h2 className="mt-4 text-center text-xl font-bold text-black">
              Are you sure you want to pay?
            </h2>
            <p className="mt-2 text-center text-sm text-slate-600">
              You will be redirected to Paystack to complete your payment securely.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="h-11 flex-1 rounded-xl border border-[#000737] font-bold text-[#000737] transition-colors hover:bg-[#000737] hover:text-white"
              >
                No
              </button>
              <button
                onClick={handleConfirmYes}
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#f81121] font-bold text-white transition-colors hover:bg-white hover:text-[#f81121] hover:ring-1 hover:ring-[#f81121]"
              >
                Yes, Proceed <FaArrowRightLong />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* keyframes */}
      <style>{`
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes popIn { from { opacity: 0; transform: scale(0.95) } to { opacity: 1; transform: scale(1) } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(12px) } to { opacity: 1; transform: translateY(0) } }
      `}</style>
    </div>
  );
};

/* ================= Reusable field ================= */
type FieldProps = {
  icon: React.ReactNode;
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  error?: string;
};

const Field = ({
  icon,
  label,
  placeholder,
  value,
  onChange,
  type = "text",
  error,
}: FieldProps) => (
  <div>
    <div
      className={[
        "flex h-16 w-full rounded-xl border bg-white transition-colors",
        error ? "border-red-500" : "border-[#010738]",
      ].join(" ")}
    >
      <div className="flex w-16 shrink-0 items-center justify-center border-r border-[#010738] text-2xl text-[#010738]">
        {icon}
      </div>
      <div className="ml-4 flex min-w-0 flex-1 flex-col justify-center">
        <label className="text-sm font-bold text-[#010738]">{label}</label>
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
        />
      </div>
    </div>
    {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
  </div>
);

export default ShippingAddress;
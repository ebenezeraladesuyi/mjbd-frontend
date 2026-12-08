import { useEffect, useMemo, useState } from "react";
import { Shirt, Minus, Plus, Check, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../../Utils/api";

type Tab = "fb" | "front" | "back";
type Placement = "Front" | "Back" | "FrontAndBack";
type Size = "M" | "L" | "XL";

type Product = {
  _id: string;
  name: string;
  basePrice: number;
  images: string[];
};

const BASE_PRICE = 10000;
const FB_PRICE = 12000;

const colors = [
  { id: "white", name: "White", value: "#ffffff", border: true },
  { id: "black", name: "Black", value: "#111111" },
  { id: "ash", name: "Ash", value: "#b2b2b2" },
  { id: "navy", name: "Navy", value: "#1e3a8a" },
  { id: "blue", name: "Blue", value: "#3b82f6" },
  { id: "red", name: "Red", value: "#ef4444" },
];

type Region = {
  _id: string;
  country: string;
  state?: string;
  price: number;
  active: boolean;
};

const CustomizeForYou = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // product id passed from gallery
  const productId =
    (location.state as { id?: string } | null)?.id ??
    localStorage.getItem("customizeProductId");

  const [product, setProduct] = useState<Product | null>(null);

  const [active, setActive] = useState<Tab>("fb");
  const [frontText, setFrontText] = useState("");
  const [backText, setBackText] = useState("");
  const [color, setColor] = useState(colors[0].id);
  const [neck, setNeck] = useState<"round" | "polo">("round");
  const [size, setSize] = useState<Size>("M");
  const [quantity, setQuantity] = useState(1);
  const [previewSide, setPreviewSide] = useState<"front" | "back">("front");

  // shipping
  const [showShipping, setShowShipping] = useState(false);
  const [regions, setRegions] = useState<Region[]>([]);
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const [country, setCountry] = useState("");
  const [state, setState] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);

  const selectedColor = colors.find((c) => c.id === color)!;

  const showFront = active === "fb" || active === "front";
  const showBack = active === "fb" || active === "back";

  const previewIsFront =
    active === "fb" ? previewSide === "front" : active === "front";
  const previewIsBack =
    active === "fb" ? previewSide === "back" : active === "back";

  const unitPrice = active === "fb" ? FB_PRICE : BASE_PRICE;
  const lineTotal = unitPrice * quantity;

  const tabs: { id: Tab; label: string }[] = [
    { id: "fb", label: "Front & Back" },
    { id: "front", label: "Front" },
    { id: "back", label: "Back" },
  ];

  const textColor = useMemo(() => {
    const dark = ["black", "navy", "blue", "red", "ash"];
    return dark.includes(color) ? "#ffffff" : "#111111";
  }, [color]);

  const changeQty = (delta: number) =>
    setQuantity((q) => Math.max(1, Math.min(99, q + delta)));

  // fetch the product from the gallery id
  useEffect(() => {
    if (!productId) return;
    api
      .get<{ product: Product }>(`/api/products/${productId}/get-product`)
      .then((r) => setProduct(r.data.product))
      .catch(() => setProduct(null));
  }, [productId]);

  // fetch regions
  useEffect(() => {
    api
      .get<{ regions: Region[] }>("/api/regions/list-region")
      .then((r) => setRegions(r.data.regions.filter((x) => x.active)))
      .catch(() => setRegions([]));
  }, []);

  const countries = useMemo(
    () => [...new Set(regions.map((r) => r.country))],
    [regions]
  );

  const statesForCountry = useMemo(
    () => regions.filter((r) => r.country === country && r.state),
    [regions, country]
  );

  const shippingFee = useMemo(() => {
    const match = regions.find(
      (r) =>
        r.country === country &&
        (statesForCountry.length === 0 || r.state === state)
    );
    return match?.price ?? 0;
  }, [regions, country, state, statesForCountry]);

  const grandTotal = lineTotal + shippingFee;

  const placement: Placement =
    active === "fb" ? "FrontAndBack" : active === "front" ? "Front" : "Back";

  const validateCustomer = () => {
    if (!customer.name.trim()) return "Full name is required";
    if (!/^\S+@\S+\.\S+$/.test(customer.email)) return "Valid email required";
    if (!/^[0-9+\-\s]{7,15}$/.test(customer.phone))
      return "Valid phone required";
    if (!customer.address.trim()) return "Address is required";
    if (!country) return "Please select a country";
    if (statesForCountry.length > 0 && !state) return "Please select a state";
    return null;
  };

  const handleOrderNow = () => {
    if (showFront && !frontText.trim()) {
      alert("Please enter the front inscription.");
      return;
    }
    if (showBack && !backText.trim()) {
      alert("Please enter the back inscription.");
      return;
    }
    setModalError(null);
    setShowShipping(true);
  };

  const handlePayNow = () => {
    const err = validateCustomer();
    if (err) {
      setModalError(err);
      return;
    }
    setModalError(null);
    setShowConfirm(true);
  };

  const handleConfirmYes = async () => {
    setShowConfirm(false);
    setSubmitting(true);
    setModalError(null);

    try {
      const res = await api.post("/api/orders/create-orders", {
        customer: {
          name: customer.name,
          email: customer.email,
          phone: customer.phone,
          address: customer.address,
          country,
          ...(statesForCountry.length > 0 ? { state } : {}),
        },
        items: [
          {
            // ✅ real product id from the gallery (fixes the 500)
            productId: product?._id ?? null,
            color: selectedColor.name,
            size,
            quantity,
            placement,
            frontInscription: showFront ? frontText : "",
            backInscription: showBack ? backText : "",
          },
        ],
      });

      const { orderId, authorizationUrl, total } = res.data;

      localStorage.setItem("orderId", orderId);
      localStorage.setItem("orderTotal", String(total));
      localStorage.setItem(
        "orderPreview",
        JSON.stringify({
          productName: product?.name ?? "Custom Design",
          image: product?.images?.[0] ?? "",
          unitPrice,
          quantity,
          placement,
          color: selectedColor.name,
          size,
          shippingFee,
          total,
          frontInscription: frontText,
          backInscription: backText,
        })
      );

      if (authorizationUrl) {
        window.location.href = authorizationUrl;
      } else {
        navigate("/verify", { state: { orderId, total } });
      }
    } catch (e) {
      const msg =
        (e as { response?: { data?: { message?: string } } })?.response?.data
          ?.message ?? "Could not create order";
      setModalError(msg);
      setSubmitting(false);
      setShowShipping(true);
    }
  };

  return (
    <div className="min-h-screen w-full bg-linear-to-b from-slate-50 to-slate-100 py-8 px-4">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-8 text-center text-2xl font-extrabold text-[#010738] sm:text-4xl">
          Customize Your Cloth
        </h1>

        {/* product banner */}
        {product && (
          <div className="mx-auto mb-6 flex max-w-md items-center gap-3 rounded-xl bg-white p-3 shadow-sm">
            <img
              src={product.images?.[0]}
              alt={product.name}
              className="h-14 w-14 rounded-lg object-cover"
            />
            <div>
              <p className="text-xs text-slate-500">Customizing</p>
              <p className="font-bold text-[#010738]">{product.name}</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* LEFT: PREVIEW */}
          <div className="flex flex-col items-center justify-start">
            <div className="relative flex aspect-3/4 w-full max-w-md items-center justify-center overflow-hidden rounded-3xl bg-gray-300 shadow-lg">
              <div className="relative flex h-full w-full items-center justify-center">
                <svg
                  viewBox="0 0 300 400"
                  className="h-[85%] w-[85%] drop-shadow-xl transition-all duration-500"
                >
                  <path
                    d="M100 30 L75 55 L40 70 L30 120 L60 130 L70 400 L230 400 L240 130 L270 120 L260 70 L225 55 L200 30
                       C185 45 115 45 100 30 Z"
                    fill={selectedColor.value}
                    stroke="rgba(0,0,0,0.15)"
                    strokeWidth="3"
                    className="transition-all duration-500"
                  />
                  <path
                    d="M100 30 C115 45 185 45 200 30"
                    fill="none"
                    stroke={
                      neck === "polo" ? "rgba(0,0,0,0.3)" : "rgba(0,0,0,0.2)"
                    }
                    strokeWidth={neck === "polo" ? 8 : 4}
                    strokeLinecap="round"
                  />
                  {neck === "polo" && (
                    <path
                      d="M150 40 L150 110"
                      stroke="rgba(0,0,0,0.3)"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  )}
                </svg>

                {previewIsFront && (
                  <div
                    className="pointer-events-none absolute left-1/2 top-[38%] w-[60%] -translate-x-1/2 -translate-y-1/2 text-center transition-opacity duration-300"
                    style={{ color: textColor }}
                  >
                    <p className="whitespace-pre-line wrap-break-word text-lg font-bold leading-tight sm:text-xl">
                      {frontText || ""}
                    </p>
                  </div>
                )}

                {previewIsBack && (
                  <div
                    className="pointer-events-none absolute left-1/2 top-[38%] w-[60%] -translate-x-1/2 -translate-y-1/2 text-center transition-opacity duration-300"
                    style={{ color: textColor }}
                  >
                    <p className="whitespace-pre-line wrap-break-word text-lg font-bold leading-tight sm:text-xl">
                      {backText || ""}
                    </p>
                  </div>
                )}

                <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white">
                  {active === "fb"
                    ? previewSide === "front"
                      ? "Front view"
                      : "Back view"
                    : active === "front"
                    ? "Front"
                    : "Back"}
                </span>
              </div>
            </div>

            <p className="mt-3 text-sm text-slate-500">
              Color:{" "}
              <span className="font-semibold text-[#010738]">
                {selectedColor.name}
              </span>
            </p>
          </div>

          {/* RIGHT: CONTROLS */}
          <div className="flex flex-col gap-6">
            {/* tabs */}
            <div>
              <h2 className="mb-2 text-lg font-semibold text-[#010738]">
                Choose Layout
              </h2>
              <div className="inline-flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm">
                {tabs.map(({ id, label }) => (
                  <button
                    key={id}
                    onClick={() => {
                      setActive(id);
                      if (id === "fb") setPreviewSide("front");
                    }}
                    className={[
                      "flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-300",
                      active === id
                        ? "bg-[#010738] text-white shadow-md"
                        : "text-[#010738]/60 hover:bg-[#010738]/5 hover:text-[#010738]",
                    ].join(" ")}
                  >
                    <Shirt className="h-4 w-4" />
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* inputs */}
            <div className="flex flex-col gap-4">
              {showFront && (
                <div>
                  <label className="mb-1 block text-sm font-semibold text-[#010738]">
                    What to put on the front?{" "}
                    <span className="font-light text-slate-400">
                      (max 30 characters)
                    </span>
                  </label>
                  <textarea
                    rows={3}
                    maxLength={30}
                    value={frontText}
                    onFocus={() => setPreviewSide("front")}
                    onChange={(e) => setFrontText(e.target.value)}
                    placeholder="e.g. Your Name"
                    className="w-full resize-none rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none transition focus:border-[#010738] focus:ring-2 focus:ring-[#010738]/20"
                  />
                  <p className="mt-1 text-right text-xs text-slate-400">
                    {frontText.length}/30
                  </p>
                </div>
              )}

              {showBack && (
                <div>
                  <label className="mb-1 block text-sm font-semibold text-[#010738]">
                    What to put on the back?{" "}
                    <span className="font-light text-slate-400">
                      (max 30 characters)
                    </span>
                  </label>
                  <textarea
                    rows={3}
                    maxLength={30}
                    value={backText}
                    onFocus={() => setPreviewSide("back")}
                    onChange={(e) => setBackText(e.target.value)}
                    placeholder="e.g. Team Name"
                    className="w-full resize-none rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none transition focus:border-[#010738] focus:ring-2 focus:ring-[#010738]/20"
                  />
                  <p className="mt-1 text-right text-xs text-slate-400">
                    {backText.length}/30
                  </p>
                </div>
              )}
            </div>

            {/* colors */}
            <div>
              <h2 className="mb-2 text-sm font-semibold text-[#010738]">
                Choose Color
              </h2>
              <div className="flex flex-wrap gap-3">
                {colors.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setColor(c.id)}
                    aria-label={c.name}
                    className={[
                      "relative h-9 w-9 rounded-full transition-transform duration-200 hover:scale-110",
                      c.border ? "border-2 border-slate-300" : "",
                      color === c.id ? "ring-2 ring-[#010738] ring-offset-2" : "",
                    ].join(" ")}
                    style={{ backgroundColor: c.value }}
                  >
                    {color === c.id && (
                      <Check
                        className="absolute inset-0 m-auto h-4 w-4"
                        style={{ color: c.id === "white" ? "#111" : "#fff" }}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* neck type */}
            <div>
              <h2 className="mb-2 text-sm font-semibold text-[#010738]">
                Select Type
              </h2>
              <div className="flex gap-4">
                {(["round", "polo"] as const).map((type) => (
                  <label
                    key={type}
                    className="flex cursor-pointer items-center gap-2 text-sm capitalize text-[#010738]"
                  >
                    <input
                      type="radio"
                      name="neck"
                      checked={neck === type}
                      onChange={() => setNeck(type)}
                      className="accent-[#010738]"
                    />
                    {type === "round" ? "Round Neck" : "Polo"}
                  </label>
                ))}
              </div>
            </div>

            {/* size + qty */}
            <div className="flex flex-wrap items-end gap-6">
              <div>
                <h2 className="mb-2 text-sm font-semibold text-[#010738]">
                  Size
                </h2>
                <select
                  value={size}
                  onChange={(e) => setSize(e.target.value as Size)}
                  className="h-10 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-[#010738]"
                >
                  <option value="M">Medium</option>
                  <option value="L">Large</option>
                  <option value="XL">Extra Large</option>
                </select>
              </div>

              <div>
                <h2 className="mb-2 text-sm font-semibold text-[#010738]">
                  Quantity
                </h2>
                <div className="flex items-center rounded-lg border border-slate-300">
                  <button
                    onClick={() => changeQty(-1)}
                    className="flex h-10 w-10 items-center justify-center text-[#010738] transition hover:bg-slate-100"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <input
                    type="number"
                    min={1}
                    max={99}
                    value={quantity}
                    onChange={(e) =>
                      setQuantity(
                        Math.max(1, Math.min(99, Number(e.target.value) || 1))
                      )
                    }
                    className="h-10 w-14 border-x border-slate-300 text-center text-sm outline-none"
                  />
                  <button
                    onClick={() => changeQty(1)}
                    className="flex h-10 w-10 items-center justify-center text-[#010738] transition hover:bg-slate-100"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PRICE SUMMARY */}
        <div className="mt-8 overflow-hidden rounded-2xl bg-[#f81121] p-5 text-white shadow-lg sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-xl font-bold sm:text-2xl">Price Summary</h2>
              <div className="mt-3 space-y-1.5 text-sm sm:text-base">
                <p className="flex justify-between gap-8">
                  <span className="opacity-90">
                    Customization (
                    {active === "fb"
                      ? "Front & Back"
                      : active === "front"
                      ? "Front"
                      : "Back"}
                    )
                  </span>
                  <span className="font-semibold">
                    ₦{unitPrice.toLocaleString()}
                  </span>
                </p>
                <p className="flex justify-between gap-8">
                  <span className="opacity-90">Quantity</span>
                  <span className="font-semibold">{quantity}</span>
                </p>
              </div>
            </div>

            <div className="text-left sm:text-right">
              <p className="text-sm opacity-80">Total</p>
              <p className="text-3xl font-extrabold sm:text-4xl">
                ₦{lineTotal.toLocaleString()}
              </p>
            </div>
          </div>

          <hr className="my-4 border-white/30" />

          <button
            onClick={handleOrderNow}
            className="h-11 w-full rounded-xl bg-white text-lg font-bold text-[#000737] transition-all duration-300 hover:bg-[#000737] hover:text-white active:scale-[0.99]"
          >
            Order Now
          </button>
        </div>
      </div>

      {/* SHIPPING MODAL */}
      {showShipping && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#010738]">
                Shipping Address
              </h2>
              <button
                onClick={() => setShowShipping(false)}
                className="rounded-lg p-1 hover:bg-slate-100"
                aria-label="Close"
              >
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>

            <div className="flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder="Full name"
                  value={customer.name}
                  onChange={(e) =>
                    setCustomer({ ...customer, name: e.target.value })
                  }
                  className="h-10 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-[#010738]"
                />
                <input
                  placeholder="Email"
                  type="email"
                  value={customer.email}
                  onChange={(e) =>
                    setCustomer({ ...customer, email: e.target.value })
                  }
                  className="h-10 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-[#010738]"
                />
              </div>

              <input
                placeholder="Phone i.e. +234 (Start With Your Country Code)"
                type="tel"
                value={customer.phone}
                onChange={(e) =>
                  setCustomer({ ...customer, phone: e.target.value })
                }
                className="h-10 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-[#010738]"
              />

              <input
                placeholder="Address"
                value={customer.address}
                onChange={(e) =>
                  setCustomer({ ...customer, address: e.target.value })
                }
                className="h-10 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-[#010738]"
              />

              <div className="grid grid-cols-2 gap-3">
                <select
                  value={country}
                  onChange={(e) => {
                    setCountry(e.target.value);
                    setState("");
                  }}
                  className="h-10 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-[#010738]"
                >
                  <option value="">Select country</option>
                  {countries.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>

                {statesForCountry.length > 0 ? (
                  <select
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="h-10 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-[#010738]"
                  >
                    <option value="">Select state</option>
                    {statesForCountry.map((r) => (
                      <option key={r._id} value={r.state}>
                        {r.state}
                      </option>
                    ))}
                  </select>
                ) : (
                  <div className="h-10 rounded-lg border border-dashed border-slate-200 px-3 text-xs leading-10 text-slate-400">
                    {country ? "Country-wide shipping" : "Select country"}
                  </div>
                )}
              </div>

              <div className="rounded-lg bg-slate-50 p-3 text-sm text-slate-600">
                <p className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₦{lineTotal.toLocaleString()}</span>
                </p>
                <p className="flex justify-between">
                  <span>Shipping</span>
                  <span>₦{shippingFee.toLocaleString()}</span>
                </p>
                <hr className="my-1.5" />
                <p className="flex justify-between text-base font-bold text-[#010738]">
                  <span>Total</span>
                  <span>₦{grandTotal.toLocaleString()}</span>
                </p>
              </div>

              {modalError && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                  {modalError}
                </p>
              )}

              <button
                onClick={handlePayNow}
                disabled={submitting}
                className="h-11 w-full rounded-xl bg-[#f81121] text-lg font-bold text-white transition-all hover:bg-[#c5030a] disabled:opacity-60"
              >
                {submitting ? "Processing…" : "Pay Now"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CONFIRM MODAL */}
      {showConfirm && (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <h2 className="text-center text-lg font-bold text-[#010738]">
              Are you sure you want to pay?
            </h2>
            <p className="mt-2 text-center text-sm text-slate-600">
              You will be redirected to Paystack to complete your payment
              securely.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="h-11 flex-1 rounded-xl border border-[#010738] font-bold text-[#010738] hover:bg-[#010738] hover:text-white"
              >
                No
              </button>
              <button
                onClick={handleConfirmYes}
                className="h-11 flex-1 rounded-xl bg-[#f81121] font-bold text-white hover:bg-[#c5030a]"
              >
                Yes, Proceed
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomizeForYou;
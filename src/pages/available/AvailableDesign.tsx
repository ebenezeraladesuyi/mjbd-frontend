import { useEffect, useMemo, useState } from "react";
import { Minus, Plus, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../../Utils/api";

type Placement = "Front" | "Back" | "FrontAndBack";

type Product = {
  _id: string;
  name: string;
  category: string;
  basePrice: number;
  colors: string[];
  sizes: string[];
  images: string[];
  comingSoon: boolean;
  badge: string | null;
  active: boolean;
  description?: string;
};

type Region = {
  _id: string;
  country: string;
  state?: string;
  price: number;
  active: boolean;
};

const FB_SURCHARGE = 2000;

const colorSwatches: Record<string, string> = {
  White: "#ffffff",
  Black: "#111111",
  Ash: "#b2b2b2",
  Navy: "#1e3a8a",
  Blue: "#3b82f6",
  RoyalBlue: "#1d4ed8",
  Red: "#ef4444",
};

const AvailableDesign = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const productId =
    (location.state as { id?: string } | null)?.id ??
    localStorage.getItem("selectedProductId");

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [placement, setPlacement] = useState<Placement>("Front");
  const [color, setColor] = useState("");
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(1);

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

  useEffect(() => {
    if (!productId) {
      setError("No product selected.");
      setLoading(false);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        const res = await api.get<{ success: boolean; product: Product }>(
          `/api/products/${productId}/get-product`
        );
        if (!cancelled) {
          setProduct(res.data.product);
          setColor(res.data.product.colors[0] ?? "");
          setSize(res.data.product.sizes[0] ?? "");
        }
      } catch (e) {
        if (!cancelled)
          setError(e instanceof Error ? e.message : "Could not load product");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [productId]);

  useEffect(() => {
    api
      .get<{ regions: Region[] }>("/api/regions/list-region")
      .then((r) => setRegions(r.data.regions.filter((x) => x.active)))
      .catch(() => setRegions([]));
  }, []);

  const unitPrice = useMemo(() => {
    if (!product) return 0;
    return placement === "FrontAndBack"
      ? product.basePrice + FB_SURCHARGE
      : product.basePrice;
  }, [product, placement]);

  const lineTotal = unitPrice * quantity;
  const placementLabel =
    placement === "FrontAndBack" ? "Front & Back" : placement;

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

  const changeQty = (d: number) =>
    setQuantity((q) => Math.max(1, Math.min(99, q + d)));

  const needsFront =
    placement === "Front" || placement === "FrontAndBack";
  const needsBack = placement === "Back" || placement === "FrontAndBack";

  const validateCustomer = () => {
    if (!customer.name.trim()) return "Full name is required";
    if (!/^\S+@\S+\.\S+$/.test(customer.email)) return "Valid email required";
    if (!/^[0-9+\-\s]{7,15}$/.test(customer.phone))
      return "Valid phone required";
    if (!customer.address.trim()) return "Address is required";
    if (!country) return "Please select a country";
    if (statesForCountry.length > 0 && !state)
      return "Please select a state";
    return null;
  };

  const handleOrderNow = () => {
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
    if (!product) return;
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
            productId: product._id,
            color,
            size,
            quantity,
            placement,
            // pre-made design → product name is the inscription
            frontInscription: needsFront ? product.name : "",
            backInscription: needsBack ? product.name : "",
          },
        ],
      });

      const { orderId, authorizationUrl, total } = res.data;

      localStorage.setItem("orderId", orderId);
      localStorage.setItem("orderTotal", String(total));
      localStorage.setItem(
        "orderPreview",
        JSON.stringify({
          productName: product.name,
          image: product.images[0] ?? "",
          unitPrice,
          quantity,
          placement,
          color,
          size,
          shippingFee,
          total,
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

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <span className="h-8 w-8 animate-spin rounded-full border-4 border-[#010738] border-t-transparent" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4">
        <p className="text-center text-slate-600">
          {error ?? "Product not found."}
        </p>
        <button
          onClick={() => navigate("/shop-now")}
          className="rounded-xl bg-[#010738] px-5 py-2.5 text-sm font-semibold text-white"
        >
          Back to Gallery
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-linear-to-b from-slate-50 to-slate-100 py-8 px-4">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-2 text-center text-2xl font-extrabold text-[#010738] sm:text-4xl">
          {product.name}
        </h1>
        <p className="mb-8 text-center text-sm text-slate-500">
          {product.category} · {product.description ?? ""}
        </p>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* LEFT */}
          <div className="flex flex-col items-center">
            <div className="relative flex aspect-3/4 w-full max-w-md items-center justify-center overflow-hidden rounded-3xl bg-gray-300 shadow-lg">
              <img
                src={product.images[0]}
                alt={product.name}
                className="h-full w-full object-contain p-4"
              />
              <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white">
                {placementLabel}
              </span>
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="mb-2 text-sm font-semibold text-[#010738]">
                Place Design On
              </h2>
              <select
                value={placement}
                onChange={(e) => setPlacement(e.target.value as Placement)}
                className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-[#010738]"
              >
                <option value="Front">Front</option>
                <option value="Back">Back</option>
                <option value="FrontAndBack">Front & Back (+₦2,000)</option>
              </select>
            </div>

            <div>
              <h2 className="mb-2 text-sm font-semibold text-[#010738]">
                Choose Color
              </h2>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((c) => {
                  const hex = colorSwatches[c] ?? "#e5e7eb";
                  const isWhite = c === "White";
                  return (
                    <button
                      key={c}
                      onClick={() => setColor(c)}
                      aria-label={c}
                      className={[
                        "relative h-9 w-9 rounded-full transition-transform hover:scale-110",
                        isWhite ? "border-2 border-slate-300" : "",
                        color === c ? "ring-2 ring-[#010738] ring-offset-2" : "",
                      ].join(" ")}
                      style={{ backgroundColor: hex }}
                    >
                      {color === c && (
                        <span
                          className="absolute inset-0 flex items-center justify-center text-[10px] font-bold"
                          style={{ color: isWhite ? "#111" : "#fff" }}
                        >
                          ✓
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-xs text-slate-500">
                Selected:{" "}
                <span className="font-semibold text-[#010738]">{color}</span>
              </p>
            </div>

            <div className="flex flex-wrap items-end gap-6">
              <div>
                <h2 className="mb-2 text-sm font-semibold text-[#010738]">
                  Size
                </h2>
                <select
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="h-10 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-[#010738]"
                >
                  {product.sizes.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <h2 className="mb-2 text-sm font-semibold text-[#010738]">
                  Quantity
                </h2>
                <div className="flex items-center rounded-lg border border-slate-300">
                  <button
                    onClick={() => changeQty(-1)}
                    className="flex h-10 w-10 items-center justify-center text-[#010738] hover:bg-slate-100"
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
                    className="flex h-10 w-10 items-center justify-center text-[#010738] hover:bg-slate-100"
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
                  <span className="opacity-90">Design ({placementLabel})</span>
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
            disabled={product.comingSoon}
            className="h-11 w-full rounded-xl bg-white text-lg font-bold text-[#000737] transition-all duration-300 hover:bg-[#000737] hover:text-white disabled:opacity-60"
          >
            {product.comingSoon ? "Coming Soon" : "Order Now"}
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

export default AvailableDesign;
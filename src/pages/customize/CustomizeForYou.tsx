import { useState, useMemo } from "react";
import { Shirt, Minus, Plus, Check } from "lucide-react";
import { useNavigate } from "react-router-dom";

type Tab = "fb" | "front" | "back";

const BASE_PRICE = 10000;
const FB_PRICE = 12000;

const colors = [
  { id: "white", name: "White", value: "#ffffff", border: true },
  { id: "black", name: "Black", value: "#111111" },
  { id: "gray", name: "Gray", value: "#6b7280" },
  { id: "navy", name: "Navy", value: "#1e3a8a" },
  { id: "blue", name: "Blue", value: "#3b82f6" },
  { id: "red", name: "Red", value: "#ef4444" },
];

const CustomizeForYou = () => {
  const navigate = useNavigate();

  const [active, setActive] = useState<Tab>("fb");
  const [frontText, setFrontText] = useState("");
  const [backText, setBackText] = useState("");
  const [color, setColor] = useState(colors[0].id);
  const [neck, setNeck] = useState<"round" | "polo">("round");
  const [size, setSize] = useState("Medium");
  const [quantity, setQuantity] = useState(1);

  // which side the preview shows (only matters on the "fb" tab)
  const [previewSide, setPreviewSide] = useState<"front" | "back">("front");

  const selectedColor = colors.find((c) => c.id === color)!;

  const showFront = active === "fb" || active === "front";
  const showBack = active === "fb" || active === "back";

  // what the preview renders
  const previewIsFront = active === "fb" ? previewSide === "front" : active === "front";
  const previewIsBack = active === "fb" ? previewSide === "back" : active === "back";

  const unitPrice = active === "fb" ? FB_PRICE : BASE_PRICE;
  const total = unitPrice * quantity;

  const tabs: { id: Tab; label: string }[] = [
    { id: "fb", label: "Front & Back" },
    { id: "front", label: "Front" },
    { id: "back", label: "Back" },
  ];

  const textColor = useMemo(() => {
    const dark = ["black", "navy", "blue", "red", "gray"];
    return dark.includes(color) ? "#ffffff" : "#111111";
  }, [color]);

  const changeQty = (delta: number) => {
    setQuantity((q) => Math.max(1, Math.min(99, q + delta)));
  };

  const handleOrderNow = () => {
    localStorage.setItem("orderTotal", String(total));
    navigate("/order", { state: { total } });
  };

  return (
    <div className="min-h-screen w-full bg-linear-to-b from-slate-50 to-slate-100 py-8 px-4">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-8 text-2xl font-extrabold text-[#010738] sm:text-4xl text-center">
          Customize Your Cloth
        </h1>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* ============ LEFT: PREVIEW ============ */}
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
                    stroke={neck === "polo" ? "rgba(0,0,0,0.3)" : "rgba(0,0,0,0.2)"}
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

                {/* front text overlay */}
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

                {/* back text overlay */}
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

                {/* corner label */}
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
              Color: <span className="font-semibold text-[#010738]">{selectedColor.name}</span>
            </p>
          </div>

          {/* ============ RIGHT: CONTROLS ============ */}
          <div className="flex flex-col gap-6">
            {/* tabs */}
            <div>
              <h2 className="mb-2 text-lg font-semibold text-[#010738]">Choose Layout</h2>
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
                <div className="animate-[fadeIn_0.3s_ease]">
                  <label className="mb-1 block text-sm font-semibold text-[#010738]">
                    What to put on the front?{" "}
                    <span className="font-light text-slate-400">(max 30 characters)</span>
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
                <div className="animate-[fadeIn_0.3s_ease]">
                  <label className="mb-1 block text-sm font-semibold text-[#010738]">
                    What to put on the back?{" "}
                    <span className="font-light text-slate-400">(max 30 characters)</span>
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
              <h2 className="mb-2 text-sm font-semibold text-[#010738]">Choose Color</h2>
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
              <h2 className="mb-2 text-sm font-semibold text-[#010738]">Select Type</h2>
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

            {/* size + quantity */}
            <div className="flex flex-wrap items-end gap-6">
              <div>
                <h2 className="mb-2 text-sm font-semibold text-[#010738]">Size</h2>
                <select
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="h-10 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-[#010738]"
                >
                  <option>Medium</option>
                  <option>Large</option>
                  <option>Extra Large</option>
                </select>
              </div>

              <div>
                <h2 className="mb-2 text-sm font-semibold text-[#010738]">Quantity</h2>
                <div className="flex items-center rounded-lg border border-slate-300">
                  <button
                    onClick={() => changeQty(-1)}
                    className="flex h-10 w-10 items-center justify-center text-[#010738] transition hover:bg-slate-100"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <input
                    type="number"
                    min={1}
                    max={99}
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Math.min(99, Number(e.target.value) || 1)))}
                    className="h-10 w-14 border-x border-slate-300 text-center text-sm outline-none"
                  />
                  <button
                    onClick={() => changeQty(1)}
                    className="flex h-10 w-10 items-center justify-center text-[#010738] transition hover:bg-slate-100"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ============ PRICE SUMMARY ============ */}
        <div className="mt-8 overflow-hidden rounded-2xl bg-[#f81121] p-5 text-white shadow-lg sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-xl font-bold sm:text-2xl">Price Summary</h2>
              <div className="mt-3 space-y-1.5 text-sm sm:text-base">
                <p className="flex justify-between gap-8">
                  <span className="opacity-90">
                    Customization ({active === "fb" ? "Front & Back" : active === "front" ? "Front" : "Back"})
                  </span>
                  <span className="font-semibold">₦{unitPrice.toLocaleString()}</span>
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
                ₦{total.toLocaleString()}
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

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-6px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default CustomizeForYou;
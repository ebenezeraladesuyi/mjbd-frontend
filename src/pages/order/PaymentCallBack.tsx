import { useEffect, useRef, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { MdOutlineContentCopy } from "react-icons/md";
import api from "../../Utils/api";

type VerifyResponse = {
  success: boolean;
  status: string;
  amount: number;
};

const PaymentCallback = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState<"loading" | "ok" | "fail">("loading");
  const [message, setMessage] = useState("");
  const [orderId, setOrderId] = useState("");
  const [copied, setCopied] = useState(false);
  const ranRef = useRef(false);

  useEffect(() => {
    if (ranRef.current) return;
    ranRef.current = true;

    const reference = params.get("reference") ?? params.get("trxref");
    if (!reference) {
      setStatus("fail");
      setMessage("No payment reference found.");
      return;
    }

    // clean the URL
    navigate("/verify", { replace: true });

    api
      .get<VerifyResponse>(`/api/payments/verify/${reference}`)
      .then((res) => {
        const data = res.data;
        if (data.success === true && data.status === "success") {
          setStatus("ok");
          setOrderId(reference);           // reference IS the order id
          localStorage.setItem("orderId", reference);
          localStorage.setItem("lastReference", reference);
        } else {
          setStatus("fail");
          setMessage(`Payment ${data.status ?? "failed"}. Please try again.`);
        }
      })
      .catch((e) => {
        setStatus("fail");
        setMessage(e?.response?.data?.message ?? "Could not verify payment.");
      });
  }, [params, navigate]);

  const copyOrderId = async () => {
    if (!orderId) return;
    try {
      await navigator.clipboard.writeText(orderId);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4">
      {status === "loading" && (
        <>
          <span className="h-10 w-10 animate-spin rounded-full border-4 border-[#010738] border-t-transparent" />
          <p className="text-slate-600">Verifying payment…</p>
        </>
      )}

      {status === "ok" && (
        <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-lg">
          <IoIosCheckmarkCircle className="mx-auto h-16 w-16 text-green-600" />
          <h1 className="mt-4 text-center text-2xl font-bold text-[#010738]">
            Order Confirmed
          </h1>
          <p className="mt-2 text-center text-sm text-slate-600">
            Thank you for your purchase.
          </p>

          <div className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-green-700 bg-green-50 p-3">
            <div className="min-w-0">
              <p className="text-xs text-green-800">Order ID</p>
              <p className="truncate font-mono text-sm font-bold text-[#010738]">
                {orderId}
              </p>
            </div>
            <button
              onClick={copyOrderId}
              className={[
                "flex h-9 shrink-0 items-center gap-1.5 rounded-lg px-3 text-xs font-bold text-white",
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

          <div className="mt-4 rounded-xl bg-blue-50 p-3 text-center text-sm text-[#010738]">
      <p>📧 Your Order ID has been sent to your email.</p>
      <p className="mt-1 text-xs text-slate-600">
        Please keep it safe — you'll need it for future reference and support.
      </p>
    </div>

          <button
            onClick={() => navigate("/track-order")}
            className="mt-6 w-full rounded-xl bg-[#010738] py-2.5 text-sm font-semibold text-white"
          >
            Track Order
          </button>
        </div>
      )}

      {status === "fail" && (
        <>
          <h1 className="text-2xl font-bold text-red-600">Payment Failed</h1>
          <p className="text-center text-slate-600">{message}</p>
          <button
            onClick={() => navigate("/shop-now")}
            className="rounded-xl bg-[#010738] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Back to Shop
          </button>
        </>
      )}
    </div>
  );
};

export default PaymentCallback;
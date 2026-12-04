import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import api from "../../Utils/api";

type VerifyResponse = {
  success?: boolean;
  status?: string | boolean;
  message?: string;
  orderId?: string;
  payment?: { status?: string };
  data?: { status?: string };
};

const PaymentCallback = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState<"loading" | "ok" | "fail">("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const reference = params.get("reference") ?? params.get("trxref");
    if (!reference) {
      setStatus("fail");
      setMessage("No payment reference found.");
      return;
    }

    api
      .get<VerifyResponse>(`/api/payments/verify/${reference}`)
      .then((res) => {
        const data = res.data;

        // Handle multiple possible shapes from the backend:
        // 1) { success: true, status: "success" }
        // 2) { success: true, payment: { status: "success" } }
        // 3) raw Paystack: { status: true, data: { status: "success" } }
        const ok =
          (data.success === true &&
            (data.status === "success" ||
              data.payment?.status === "success")) ||
          (data.status === true && data.data?.status === "success");

        if (ok) {
          setStatus("ok");
          localStorage.setItem("lastReference", reference);
          if (data.orderId) {
            localStorage.setItem("orderId", data.orderId);
          }
          setTimeout(
            () => navigate("/verify", { state: { reference } }),
            1500
          );
        } else {
          setStatus("fail");
          setMessage(data.message ?? "Payment was not successful.");
        }
      })
      .catch((e) => {
        setStatus("fail");
        setMessage(
          e?.response?.data?.message ?? "Could not verify payment."
        );
      });
  }, [params, navigate]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4">
      {status === "loading" && (
        <>
          <span className="h-10 w-10 animate-spin rounded-full border-4 border-[#010738] border-t-transparent" />
          <p className="text-slate-600">Verifying payment…</p>
        </>
      )}

      {status === "ok" && (
        <>
          <h1 className="text-2xl font-bold text-green-600">
            Payment Confirmed!
          </h1>
          <p className="text-slate-600">Redirecting to your order…</p>
        </>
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
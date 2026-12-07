import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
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

  useEffect(() => {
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

        // matches backend exactly: { success, status, amount }
        if (data.success === true && data.status === "success") {
          setStatus("ok");
          localStorage.setItem("lastReference", reference);
          localStorage.setItem("orderId", reference); // reference IS the order id
          setTimeout(
            () => navigate("/order", { state: { reference, orderId: reference } }),
            1500
          );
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
          <h1 className="text-2xl font-bold text-green-600">Payment Confirmed!</h1>
          <p className="text-slate-600">Redirecting to your order…</p>
        </>
      )}

      {status === "fail" && (
        <>
          <h1 className="text-2xl font-bold text-red-600">Payment Failed</h1>
          <p className="text-center text-slate-600">{message}</p>
          <button
            onClick={() => navigate("/gallery")}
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
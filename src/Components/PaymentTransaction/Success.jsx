import { useState } from "react";
import { Link } from "react-router-dom";

export default function PaymentSuccess() {
  const [showReceipt, setShowReceipt] = useState(false);
  const [copied, setCopied] = useState(false);

  const orderCode = "ORD-84920";

  const handleCopy = () => {
    navigator.clipboard?.writeText(orderCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white max-w-md w-full rounded-2xl p-8 shadow text-center">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-3xl font-bold mx-auto mb-4">
          ✓
        </div>

        <h1 className="text-2xl font-bold text-slate-800 mb-2">
          Payment Successful!
        </h1>

        <p className="text-slate-600 mb-6">
          Thanks for your payment. Your order is confirmed.
        </p>

        {/* Interactive order code box */}
        <div className="flex items-center justify-between bg-slate-100 px-4 py-3 rounded-xl mb-4">
          <span className="text-sm font-medium text-slate-700">
            Order: <strong>{orderCode}</strong>
          </span>
          <button
            onClick={handleCopy}
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 cursor-pointer"
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>

        {/* Toggle receipt details */}
        <button
          onClick={() => setShowReceipt(!showReceipt)}
          className="text-sm text-slate-600 underline hover:text-slate-900 mb-6 inline-block cursor-pointer"
        >
          {showReceipt ? "Hide receipt details" : "Show receipt details"}
        </button>

        {showReceipt && (
          <div className="text-left text-sm bg-emerald-50 border border-emerald-200 rounded-xl p-4 mb-6 space-y-1 text-slate-700">
            <p><strong>Status:</strong> Paid via Stripe</p>
            <p><strong>Order ID:</strong> {orderCode}</p>
            <p><strong>Email receipt:</strong> Sent to your inbox</p>
          </div>
        )}

        <div className="flex gap-3">
          <Link
            to="/orders"
            className="flex-1 bg-indigo-600 text-white py-2.5 rounded-xl font-medium hover:bg-indigo-700"
          >
            View Orders
          </Link>
          <Link
            to="/"
            className="flex-1 border border-slate-300 text-slate-700 py-2.5 rounded-xl font-medium hover:bg-slate-50"
          >
            Shop More
          </Link>
        </div>
      </div>
    </div>
  );
}
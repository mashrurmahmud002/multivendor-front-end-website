import { useState } from "react";
import { Link } from "react-router-dom";

export default function PaymentCancel() {
  const [showHelp, setShowHelp] = useState(false);

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white max-w-md w-full rounded-2xl p-8 shadow text-center">
        <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center text-3xl font-bold mx-auto mb-4">
          !
        </div>

        <h1 className="text-2xl font-bold text-slate-800 mb-2">
          Payment Cancelled
        </h1>

        <p className="text-slate-600 mb-6">
          You cancelled the checkout. No money was charged to your card.
        </p>

        <button
          onClick={() => setShowHelp(!showHelp)}
          className="text-sm text-slate-600 underline hover:text-slate-900 mb-6 inline-block cursor-pointer"
        >
          {showHelp ? "Hide info" : "What happens to my cart?"}
        </button>

        {showHelp && (
          <div className="text-left text-sm bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 text-slate-700">
            Your items are still saved in your cart. You can go back and try paying again anytime.
          </div>
        )}

        <div className="flex gap-3">
          <Link
            to="/checkout"
            className="flex-1 bg-indigo-600 text-white py-2.5 rounded-xl font-medium hover:bg-indigo-700"
          >
            Try Again
          </Link>
          <Link
            to="/"
            className="flex-1 border border-slate-300 text-slate-700 py-2.5 rounded-xl font-medium hover:bg-slate-50"
          >
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
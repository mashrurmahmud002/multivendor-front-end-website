import React, { useContext, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";

const OrderSummary = ({
  subtotal = 341,
  totalItems = 3,
  tax = 27,
  shipping = 0,
}) => {
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [message, setMessage] = useState("");

  const total = subtotal + shipping + tax - discount;

  const { user } = useContext(AuthContext);

  // Apply promo code
  const handleApplyPromo = () => {
    if (!promoCode.trim()) {
      setMessage("Please enter a promo code");
      return;
    }

    if (promoCode.toUpperCase() === "SAVE10") {
      const discountAmount = subtotal * 0.1;

      setDiscount(discountAmount);
      setMessage("Promo code applied successfully!");
    } else {
      setDiscount(0);
      setMessage("Invalid promo code");
    }
  };

  const handleCheckout = () => {
    console.log("Proceeding to checkout...");
  };

  return (
    <div className="w-full max-w-[460px] mx-auto lg:mx-0 lg:sticky lg:top-6 border border-black bg-white">

      {/* Header */}
      <div className="px-4 sm:px-5 md:px-6 py-6 sm:py-8 border-b border-black">
        <p className="text-[10px] sm:text-[11px] tracking-[2px] uppercase text-gray-600 mb-2 sm:mb-3">
          Checkout
        </p>

        <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-black">
          Order Summary
        </h2>
      </div>

      {/* Price Details */}
      <div className="px-4 sm:px-5 md:px-6 py-5 sm:py-6 space-y-3 sm:space-y-4 border-b border-gray-200">

        <div className="flex justify-between items-center gap-4">
          <p className="text-sm text-gray-500 min-w-0">
            Subtotal ({totalItems} items)
          </p>

          <p className="font-bold text-sm shrink-0">
            ${subtotal.toFixed(2)}
          </p>
        </div>

        <div className="flex justify-between items-center gap-4">
          <p className="text-sm text-gray-500 min-w-0">Shipping</p>

          <p className="font-bold text-sm shrink-0">
            {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
          </p>
        </div>

        <div className="flex justify-between items-center gap-4">
          <p className="text-sm text-gray-500 min-w-0">Estimated tax</p>

          <p className="font-bold text-sm shrink-0">
            ${tax.toFixed(2)}
          </p>
        </div>

        {discount > 0 && (
          <div className="flex justify-between items-center gap-4">
            <p className="text-sm text-green-600 min-w-0">Discount</p>
            <p className="font-bold text-sm text-green-600 shrink-0">
              -${discount.toFixed(2)}
            </p>
          </div>
        )}

      </div>

      {/* Promo Code */}
      <div className="px-4 sm:px-5 md:px-6 py-5 sm:py-6 border-b border-black">

        <label
          htmlFor="promo-code"
          className="block text-[10px] sm:text-[11px] font-bold tracking-[2px] uppercase mb-3"
        >
          Promo Code
        </label>

        <div className="flex h-12 sm:h-[52px] border border-black">

          <input
            id="promo-code"
            type="text"
            placeholder="Enter code"
            value={promoCode}
            onChange={(e) => setPromoCode(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleApplyPromo()}
            /* text-base on mobile prevents iOS auto-zoom on focus */
            className="flex-1 w-full min-w-0 px-3 text-base sm:text-sm outline-none placeholder:text-gray-400"
          />

          <button
            type="button"
            onClick={handleApplyPromo}
            className="shrink-0 bg-black text-white px-4 sm:px-5 text-[11px] font-bold tracking-widest uppercase hover:bg-gray-800 transition"
          >
            Apply
          </button>

        </div>

        {message && (
          <p className={`text-xs mt-2 ${
            discount > 0 ? "text-green-600" : "text-red-500"
          }`}>
            {message}
          </p>
        )}

      </div>

      {/* Order Total */}
      <div className="px-4 sm:px-5 md:px-6 py-6 sm:py-7">

        <div className="flex flex-wrap justify-between items-end sm:items-center gap-x-4 gap-y-2 mb-5 sm:mb-6">

          <div className="min-w-0">
            <p className="text-[10px] sm:text-[11px] font-bold tracking-[2px] uppercase text-gray-500">
              Order Total
            </p>

            <p className="text-xs text-gray-400 mt-1 sm:mt-2">
              USD / Taxes included
            </p>
          </div>

          <h3 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight break-all">
            ${total.toFixed(2)}
          </h3>

        </div>

        {/* Checkout Button */}
        <button
          type="button"
          onClick={handleCheckout}
          className="w-full h-12 sm:h-[54px] bg-[#ed2e12] text-white flex justify-between items-center gap-3 px-4 sm:px-6 hover:bg-black transition-colors duration-300"
        >
          <span className="text-[11px] font-bold tracking-[1.5px] uppercase text-left">
            Proceed to Checkout
          </span>

          <span className="text-lg shrink-0">→</span>
        </button>

        {/* Footer */}
        <p className="text-center text-[11px] sm:text-xs text-gray-500 mt-4 sm:mt-5 leading-relaxed">
          Secure checkout · Encrypted payment · Easy returns
        </p>

      </div>

    </div>
  );
};

export default OrderSummary;
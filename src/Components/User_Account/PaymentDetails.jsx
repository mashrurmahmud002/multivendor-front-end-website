const card = {
  label: "Primary card",
  brand: "Visa",
  last4: "4242",
  holder: "Alex Morgan",
  expiry: "09/28",
};

export default function PaymentMethod() {
  return (
    <section className="w-full border border-black bg-white font-sans">
      {/* Header */}
      <div className="px-6 py-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-600">
          Checkout
        </p>
        <h2 className="mt-2 text-xl font-extrabold uppercase tracking-tight text-black">
          Payment method
        </h2>
      </div>

      {/* Card */}
      <div className="bg-black px-6 py-5 text-white">
        <div className="flex items-center justify-between">
          <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400">
            {card.label}
          </p>
          <p className="text-[10px] font-bold uppercase tracking-[0.15em]">
            {card.brand}
          </p>
        </div>

        <p className="mt-5 text-xl font-extrabold tracking-[0.15em]">
          •••• {card.last4}
        </p>

        <div className="mt-5 flex items-center justify-between">
          <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400">
            {card.holder}
          </p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400">
            Exp. {card.expiry}
          </p>
        </div>
      </div>
    </section>
  );
}
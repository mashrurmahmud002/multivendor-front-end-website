const ShoppingCartHeader = ({
  totalItems = 3,
  subtotal = 120,
  shippingThreshold = 100,
  savedAmount = 12,
}) => {
  const shippingUnlocked = subtotal >= shippingThreshold;
  const remaining = Math.max(shippingThreshold - subtotal, 0);

  const progress =
    shippingThreshold > 0
      ? Math.min((subtotal / shippingThreshold) * 100, 100)
      : 100;

  return (
    <section className="w-full border border-gray-200">
      {/* Cart Heading */}
      <div className="min-h-[170px] sm:min-h-[210px] md:min-h-[240px] px-4 sm:px-6 md:px-10 py-6 sm:py-8 md:py-10 flex flex-col justify-between gap-6">

        <p className="text-[10px] md:text-xs font-medium tracking-[2px] uppercase text-gray-700">
          Your Selection
        </p>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
          <h1 className="text-[2.5rem] sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-[-1.5px] sm:tracking-[-2px] md:tracking-[-3px] uppercase text-black leading-[0.9] break-words">
            Shopping Cart
          </h1>

          <p className="text-[10px] sm:text-[11px] font-semibold tracking-[2px] uppercase text-gray-800 whitespace-nowrap">
            {String(totalItems).padStart(2, "0")} Items
          </p>
        </div>
      </div>

      {/* Free Shipping Banner */}
      {/* Mobile: message + savings on one line, progress bar full width below.
          sm and up: message | progress bar | savings in a single row. */}
      <div className="bg-black text-white px-4 sm:px-6 md:px-10 py-4 sm:py-5">
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-x-4 gap-y-3">

          <p className="text-[10px] md:text-xs font-bold tracking-[1.5px] uppercase sm:whitespace-nowrap">
            {shippingUnlocked
              ? "Free Shipping Unlocked"
              : `Add $${remaining.toFixed(2)} for Free Shipping`}
          </p>

          <p className="ml-auto sm:ml-0 sm:order-last text-[10px] md:text-xs tracking-[1.5px] uppercase whitespace-nowrap text-gray-300">
            You Saved ${savedAmount}
          </p>

          {/* Progress Line */}
          <div
            role="progressbar"
            aria-label="Progress toward free shipping"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
            className="w-full sm:w-auto sm:flex-1 h-px bg-white/30 relative"
          >
            <div
              className="absolute top-0 left-0 h-full bg-white transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default ShoppingCartHeader;
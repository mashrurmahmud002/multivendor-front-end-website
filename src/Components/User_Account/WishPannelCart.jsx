const wishlistItems = [
  { id: 1, name: "Raw Denim Selvedge Jacket", brand: "Atelier Nord", price: 295 },
  { id: 2, name: "Cork Yoga Mat 6mm", brand: "Peak Supply Co.", price: 85 },
  { id: 3, name: "Steel Wall Clock", brand: "Mono Works", price: 72 },
];

const totalSaved = 12;

export default function WishlistPanel() {
  return (
    <section className="w-full max-w-[480px] border border-black bg-white font-sans">
      {/* Header */}
      <div className="border-b border-black px-5 py-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-600">
          Heart button activity
        </p>
        <h2 className="mt-2 text-xl font-extrabold uppercase tracking-tight text-black">
          Your wishlist
        </h2>
      </div>

      {/* Items */}
      <div>
        {wishlistItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 border-b border-gray-200 px-5 py-4 last:border-b-0"
          >
            {/* Heart box */}
            <div className="flex h-10 w-10 items-center justify-center border border-black">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 fill-black"
                aria-hidden="true"
              >
                <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.7 4.5 6.4 4.5c2.1 0 3.7 1.2 5.6 3.1 1.9-1.9 3.5-3.1 5.6-3.1 3.7 0 5.5 3.9 4 7.3C19.5 16.4 12 21 12 21z" />
              </svg>
            </div>

            {/* Name + brand */}
            <div className="flex-1">
              <p className="text-sm font-bold text-black">{item.name}</p>
              <p className="text-[11px] uppercase tracking-[0.15em] text-gray-400">
                {item.brand}
              </p>
            </div>

            {/* Price */}
            <p className="text-sm font-bold text-black">${item.price}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-black px-5 py-4">
        <p className="text-xs text-gray-500">{totalSaved} products saved</p>

        <button className="border border-black px-6 py-3 text-[11px] font-bold uppercase tracking-[0.15em] text-black hover:bg-black hover:text-white">
          Browse more
        </button>
      </div>
    </section>
  );
}
export default function PageHeader() {
  return (
    <header className="flex items-end justify-between shadow-lg bg-white px-6 py-6 font-sans">
      {/* Left side: breadcrumb, title, description */}
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-600">
          Overview / Today
        </p>

        <h1 className="mt-2 text-5xl font-extrabold uppercase tracking-tight text-black">
          Your saved items
        </h1>

        <p className="mt-1 text-sm text-gray-600">
          Everything you added to cart or saved with the heart button, in one place.
        </p>
      </div>

      {/* Right side: button */}
      <button className="bg-[#e8341c] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.15em] text-white hover:bg-[#c92a15]">
        Continue shopping
      </button>
    </header>
  );
}
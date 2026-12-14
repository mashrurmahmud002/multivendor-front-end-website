import { Link } from "react-router-dom";

export default function AccountHeader() {
  return (
    <header className="border-b border-black bg-white px-8 py-7 font-['Barlow']">
      <div className="flex items-end justify-between gap-4">
        {/* Left: small label, big title, description */}
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-gray-600">
            Overview / Today
          </p>

          <h1 className="mt-3 text-6xl font-black uppercase leading-none tracking-tight text-black">
            Account Details
          </h1>

          <p className="mt-3 text-sm text-gray-600">
            Your personal information and the settings used across Marketo Marketplace.
          </p>
        </div>

        {/* Right: button */}
        <Link
          to="/shop"
          className="border border-black px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-black transition hover:bg-black hover:text-white"
        >
          Back to shop
        </Link>
      </div>
    </header>
  );
}
import { Pencil } from "lucide-react";

const address = {
  type: "Home",
  isDefault: true,
  lines: [
    "Alex Morgan",
    "124 Mercer Street, Apt 4B",
    "New York, NY 10012",
    "United States",
  ],
};

export default function DefaultAddress() {
  return (
    <section className="w-full border relative border-black bg-white font-sans">
      {/* Header */}
      <div className="border-b border-black px-5 py-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-600">
          Delivery
        </p>
        <h2 className="mt-2 text-xl font-extrabold uppercase tracking-tight text-black">
          Default address
        </h2>
      </div>

      {/* Address card */}
      <div className="px-5 py-5">
        <div className="flex items-start justify-between">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-black">
            {address.type}
          </p>

          {address.isDefault && (
            <span className="bg-black px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-white">
              Default
            </span>
          )}
        </div>

        <div className="mt-5 space-y-1.5 text-xs text-black">
          {address.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </div>
      <div className="absolute top-5 right-5 cursor-pointer text-black hover:text-gray-600">
        <Pencil />
      </div>
    </section>
  );
}
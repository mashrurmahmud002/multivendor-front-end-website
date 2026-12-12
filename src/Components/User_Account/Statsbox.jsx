const stats = [
  {
    label: "In your cart",
    value: "04",
    note: "3 products · 4 units ready for checkout",
  },
  {
    label: "Hearted items",
    value: "12",
    note: "Products saved to your wishlist",
  },
];

export default function StatsBox() {
  return (
    <section className="grid grid-cols-2 border border-black bg-white font-sans">
      {stats.map((item) => (
        <div key={item.label} className="px-5 pt-5 pb-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-600">
            {item.label}
          </p>

          <p className="mt-8 text-5xl font-extrabold text-black">
            {item.value}
          </p>

          <p className="mt-1 text-xs text-gray-600">{item.note}</p>
        </div>
      ))}
    </section>
  );
}
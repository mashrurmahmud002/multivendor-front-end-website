const securityItems = [
  {
    id: "password",
    title: "Password",
    description: "Last changed 3 months ago",
    active: true,
    activeLabel: "Active",
  },
  {
    id: "two-step",
    title: "Two-step verification",
    description: "Extra protection for your account",
    active: false,
    activeLabel: "Active",
  },
];

export default function Security() {
  return (
    <section className="w-full border border-black bg-white font-sans">
      {/* Header */}
      <div className="border-b border-black px-6 py-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-600">
          Protection
        </p>
        <h2 className="mt-2 text-xl font-extrabold uppercase tracking-tight text-black">
          Security
        </h2>
      </div>

      {/* Rows */}
      {securityItems.map((item) => (
        <div
          key={item.id}
          className="flex items-center justify-between border-b border-gray-200 px-6 py-5 last:border-b-0"
        >
          <div>
            <p className="text-sm font-bold text-black">{item.title}</p>
            <p className="mt-1 text-xs text-gray-500">{item.description}</p>
          </div>

          <span
            className={`border border-black px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] ${
              item.active ? "bg-black text-white" : "bg-white text-black"
            }`}
          >
            {item.active ? item.activeLabel : "Not set"}
          </span>
        </div>
      ))}
    </section>
  );
}
import { useState } from "react";

const initialPreferences = [
  {
    id: "orders",
    title: "Order updates",
    description: "Email and SMS notifications",
    enabled: true,
  },
  {
    id: "news",
    title: "Marketplace news",
    description: "New arrivals and selected offers",
    enabled: false,
  },
];

export default function Preferences() {
  const [preferences, setPreferences] = useState(initialPreferences);

  // Flip ON/OFF for the clicked item
  const handleToggle = (id) => {
    setPreferences(
      preferences.map((item) =>
        item.id === id ? { ...item, enabled: !item.enabled } : item
      )
    );
  };

  return (
    <section className="w-full border border-black bg-white font-sans">
      {/* Header */}
      <div className="border-b border-black px-6 py-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-600">
          Communication
        </p>
        <h2 className="mt-2 text-xl font-extrabold uppercase tracking-tight text-black">
          Preferences
        </h2>
      </div>

      {/* Rows */}
      {preferences.map((item) => (
        <div
          key={item.id}
          className="flex items-center justify-between border-b border-gray-200 px-6 py-5 last:border-b-0"
        >
          <div>
            <p className="text-sm font-bold text-black">{item.title}</p>
            <p className="mt-1 text-xs text-gray-500">{item.description}</p>
          </div>

          <button
            onClick={() => handleToggle(item.id)}
            className={`min-w-[52px] border border-black px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] ${
              item.enabled ? "bg-black text-white" : "bg-white text-black"
            }`}
          >
            {item.enabled ? "On" : "Off"}
          </button>
        </div>
      ))}
    </section>
  );
}
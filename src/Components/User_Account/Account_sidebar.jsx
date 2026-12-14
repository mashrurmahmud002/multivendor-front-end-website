import { useContext, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";
import { Link } from "react-router-dom";

const menuItems = [
  { id: "overview", label: "Overview" },
  { id: "cart", label: "Cart", count: "04" },
  { id: "wishlist", label: "Wishlist", count: "12" },
  { id: "/user-dashboard/account", label: "Account" },
];

export default function AccountSidebar() {
  const [active, setActive] = useState("overview");
  const {user} = useContext(AuthContext)

  return (
    <aside className="w-[200px] min-h-screen bg-black text-white font-sans">
      {/* Header */}
      <div className="px-5 pt-6 pb-8">
        <p className="text-[10px] tracking-[0.2em] text-gray-400 uppercase">
          Customer Account
        </p>
        <h2 className="mt-2 text-xl font-extrabold uppercase tracking-tight">
          ALEX SMITH
        </h2>
      </div>

      {/* Menu */}
      <nav>
        {menuItems.map((item, index) => {
          const isActive = active === item.id;

          return (
            <button
              key={index}
              onClick={() => setActive(item.id)}
              className={`flex w-full items-center justify-between px-5 py-3.5 text-left text-[11px] font-bold uppercase tracking-[0.15em] border-t border-gray-700 last:border-b ${
                isActive
                  ? "bg-white text-black border-white"
                  : "bg-black text-white hover:bg-gray-900"
              }`}
            >
             <Link to={item.id}> <span>{item.label}</span></Link>
              {item.count && (
                <span className="text-[11px] font-normal text-gray-400">
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Back link */}
      <a
        href="#"
        className="block px-5 pt-6 text-[11px] uppercase tracking-[0.15em] text-gray-400 hover:text-white"
      >
        ← Back to marketplace
      </a>
    </aside>
  );
}
import { useEffect, useRef, useState } from "react";
import { Heart, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useGetWishList } from "../../../Hook";

// ডামি ডাটা — পরে API থেকে আসা wishlist ডাটা দিয়ে বদলে নেবেন
const DUMMY_WISHLIST = [
  {
    _id: "p1",
    title: "Classic Leather Jacket",
    brand: "Urban Co",
    price: 4500,
    comparePrice: 5800,
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=200&q=60",
  },
  {
    _id: "p2",
    title: "Running Sneakers Pro",
    brand: "Stride",
    price: 3200,
    comparePrice: null,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&q=60",
  },
  {
    _id: "p3",
    title: "Minimal Analog Watch",
    brand: "Tempo",
    price: 6800,
    comparePrice: 7500,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&q=60",
  },
  {
    _id: "p4",
    title: "Canvas Backpack",
    brand: "Nomad",
    price: 2100,
    comparePrice: null,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200&q=60",
  },
];

const WishlistDropdown = () => {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(DUMMY_WISHLIST);
  const wrapperRef = useRef(null);

  const {data} = useGetWishList();

  const getWishList = data?.data?.items || [];

  console.log(getWishList)


  // বাইরে ক্লিক করলে বা Esc চাপলে বন্ধ হবে
  useEffect(() => {
    const handleClick = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item._id !== id));
  };

  return (
    <div ref={wrapperRef} className="relative inline-block">
      {/* ================= TRIGGER ================= */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Wishlist"
        className={`
          relative
          flex
          h-[32px]
          w-[32px]
          items-center
          justify-center
          border
          border-black
          transition
          hover:bg-black
          hover:text-white
          ${open ? "bg-black text-white" : "bg-white text-black"}
        `}
      >
        <Heart size={15} strokeWidth={1.5} />

        {items.length > 0 && (
          <span
            className="
              absolute
              -right-1.5
              -top-1.5
              flex
              h-[16px]
              min-w-[16px]
              items-center
              justify-center
              bg-red-500
              px-1
              text-[9px]
              font-bold
              text-white
            "
          >
            {items.length}
          </span>
        )}
      </button>

      {/* ================= DROPDOWN ================= */}
      <div
        className={`
          absolute
          right-0
          top-[calc(100%+8px)]
          z-50
          w-[320px]
          origin-top-right
          border
          border-black
          bg-white
          transition-all
          duration-200
          ease-out
          ${
            open
              ? "visible translate-y-0 scale-100 opacity-100"
              : "invisible -translate-y-2 scale-95 opacity-0"
          }
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-black px-3 py-2.5">
          <h3 className="text-[11px] font-black uppercase tracking-[1px]">
            Wishlist
          </h3>
          <span className="text-[10px] text-gray-500">
            {items.length} {items.length === 1 ? "item" : "items"}
          </span>
        </div>

        {/* List */}
        {items.length === 0 ? (
          <div className="flex flex-col items-center gap-2 px-4 py-8 text-center">
            <Heart size={22} strokeWidth={1.2} className="text-gray-400" />
            <p className="text-[12px] font-semibold">Your wishlist is empty</p>
            <p className="text-[11px] text-gray-500">
              Tap the heart on any product to save it here.
            </p>
          </div>
        ) : (
          <ul className="max-h-[320px] divide-y divide-black/10 overflow-y-auto">
            {getWishList?.map((item) => (
              <li
                key={item._id}
                className="group/item flex gap-3 p-3 transition hover:bg-[#f5f5f5]"
              >
                <Link
                  to={`/shop/product-details/${item._id}`}
                  onClick={() => setOpen(false)}
                  className="h-[56px] w-[56px] shrink-0 overflow-hidden bg-[#f5f5f5]"
                >
                  <img
                    src={item?.productId?.imageArray?.[0]}
                    alt={item.productId?.title}
                    className="h-full w-full object-cover"
                  />
                </Link>

                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-medium uppercase tracking-[1px] text-gray-500">
                    {item.brand}
                  </p>
                  <Link
                    to={`/shop/product-details/${item.productId?.id
}`}
                    onClick={() => setOpen(false)}
                    className="block truncate text-[13px] font-bold leading-tight"
                  >
                    {item.productId?.title}
                  </Link>
                  <div className="mt-1 flex items-center gap-1.5">
                    <span className="text-[12px] font-black">
                      ৳{item.productId?.price}
                    </span>
                    {item.productId?.comparePrice && (
                      <span className="text-[11px] text-gray-400  line-through">
                        ৳{item.productId?.comparePrice}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => removeItem(item._id)}
                  aria-label={`Remove ${item.title}`}
                  className="
                    flex
                    h-[20px]
                    w-[20px]
                    shrink-0
                    items-center
                    justify-center
                    self-start
                    border
                    border-black
                    transition
                    hover:bg-black
                    hover:text-white
                  "
                >
                  <X size={11} strokeWidth={1.8} />
                </button>
              </li>
            ))}
          </ul>
        )}

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-black p-3">
            <Link
              to="/wishlist"
              onClick={() => setOpen(false)}
              className="
                flex
                h-[32px]
                w-full
                items-center
                justify-center
                border
                border-black
                bg-black
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.8px]
                text-white
                transition
                hover:bg-white
                hover:text-black
              "
            >
              View all wishlist
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistDropdown;
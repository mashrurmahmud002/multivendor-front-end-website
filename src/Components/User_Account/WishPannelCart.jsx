import { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";
import { useGetWishList } from "../../../Hook";
import { Link } from "react-router-dom";

const wishlistItems = [
  { id: 1, name: "Raw Denim Selvedge Jacket", brand: "Atelier Nord", price: 295 },
  { id: 2, name: "Cork Yoga Mat 6mm", brand: "Peak Supply Co.", price: 85 },
  { id: 3, name: "Steel Wall Clock", brand: "Mono Works", price: 72 },
];

const totalSaved = 12;

export default function WishlistPanel() {
  const {user} = useContext(AuthContext);
  const {data} = useGetWishList();

  const getWishlistProducts = data?.data?.items;
  

  return (
    <section className="w-full  border border-black bg-white font-sans">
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
        {getWishlistProducts?.map((item) => {
          
          
          return user === item?.userId && (


          <div
            key={item.id}
            className="flex items-center gap-4 border-b border-gray-200 px-5 py-4 last:border-b-0"
          >
            {/* Heart box */}
            <div className="flex h-10 w-10 items-center justify-center border border-black">
             <img className="h-full w-full object-cover" src={item.productId?.imageArray?.[0]}  />
            </div>

            {/* Name + brand */}
            <div className="flex-1">
             <Link to={`/shop/product-details/${item.productId?._id}`}><p className="text-sm font-bold text-black">{item.productId?.title}</p></Link>
              <p className="text-[11px] uppercase tracking-[0.15em] text-gray-400">
                {item.brand}
              </p>
            </div>

            {/* Price */}
            <p className="text-sm font-bold text-black">${item.productId?.price}</p>
          </div>
        )})}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-black px-5 py-4">
        <p className="text-xs text-gray-500">{getWishlistProducts?.length} products saved</p>

        <button className="border border-black px-6 py-3 text-[11px] font-bold uppercase tracking-[0.15em] text-black hover:bg-black hover:text-white">
          Browse more
        </button>
      </div>
    </section>
  );
}
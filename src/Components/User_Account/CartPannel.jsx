import { User } from "lucide-react";
import { useGetCartProducts } from "../../../Hook";
import { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";
import { Link } from "react-router-dom";

const cartItems = [
  { id: 1, name: "Ceramic Pour-Over Set", brand: "Kinfolk Studio", qty: 1, price: 64 },
  { id: 2, name: "Modular Desk Light", brand: "Form Electric", qty: 1, price: 145 },
  { id: 3, name: "Canvas Utility Tote", brand: "Common Objects", qty: 2, price: 38 },
];

export default function CartPanel() {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalUnits = cartItems.reduce((sum, item) => sum + item.qty, 0);

  const {data} = useGetCartProducts();
  const getCartProducts = data?.data?.data?.cart;
  console.log(getCartProducts, 'getCartProducts');
  const {user} = useContext(AuthContext);

  return (
    <section className="w-full  border border-black bg-white font-sans">
      {/* Header */}
      <div className="border-b border-black px-5 py-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-600">
          Ready to buy
        </p>
        <h2 className="mt-2 text-xl font-extrabold uppercase tracking-tight text-black">
          Your cart
        </h2>
      </div>

      {/* Items */}
      <div>
        {getCartProducts?.map((item, index) => {

         
        return  user === item?.userId && (
          <div
            key={item.id}
            className="flex items-center gap-4 border-b border-gray-200 px-5 py-4 last:border-b-0"
          >
            {/* Number box */}
            <div className="flex h-10 w-10 items-center justify-center bg-black text-[11px] font-bold text-white">
               <img src={item?.productId?.imageArray?.[0]} alt="" />
            </div>

            {/* Name + details */}
            <div className="flex-1">
             <Link to={`/shop/product-details/${item.productId?._id}`}><p className="text-sm font-bold text-black">{item.productId?.title}</p></Link>
              <p className="text-[11px] uppercase tracking-[0.15em] text-gray-400">
                {item.brand} / Qty {String(item.qty).padStart(2, "0")}
              </p>
            </div>

            {/* Price */}
            <p className="text-sm font-bold text-black">${item.price}</p>
          </div>
        )})}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-black px-5 py-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400">
            Cart subtotal
          </p>
          <p className="text-xl font-extrabold text-black">${subtotal}</p>
        </div>

        <button className="bg-[#e8341c] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.15em] text-white hover:bg-[#c92a15]">
          View cart / {String(totalUnits).padStart(2, "0")}
        </button>
      </div>
    </section>
  );
}
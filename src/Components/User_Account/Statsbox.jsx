import { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";
import { useGetCartsBasedOnUsers, useGetWishListBasedOnUsers } from "../../../Hook";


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

  const {user} = useContext(AuthContext)

  const  {data} = useGetCartsBasedOnUsers(user);
  const  {data: wishlistData} = useGetWishListBasedOnUsers(user);
  const getCartProducts = data?.data?.data?.cart1;
  const getWishlistProducts = wishlistData?.data?.data?.items;
  


  
  return (
    <section className="grid grid-cols-2 border border-black bg-white font-sans">
      
        <div  className="px-5 pt-5 pb-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-600">
            In your cart
          </p>

          <p className="mt-8 text-5xl font-extrabold text-black">
            {getCartProducts?.length}
          </p>

          <p className="mt-1 text-xs text-gray-600"></p>
        </div>
          <div  className="px-5 pt-5 pb-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-600">
            In your wishlist
          </p>

          <p className="mt-8 text-5xl font-extrabold text-black">
            {getWishlistProducts?.length}
          </p>

          <p className="mt-1 text-xs text-gray-600"></p>
        </div>
     
    </section>
  );
}
import { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";
import { useGetCartsBasedOnUsers, useGetWishListBasedOnUsers } from "../../../Hook";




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
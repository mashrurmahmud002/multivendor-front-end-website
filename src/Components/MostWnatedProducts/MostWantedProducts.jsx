import { Heart } from "lucide-react";
import {
  useCreateAddtoCardProducts,
  useGetProducts,
  useGetWishList,
  useToggleWishLList,
} from "../../../Hook";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";

const MostWanted = () => {
  const { data } = useGetProducts();
  const { user } = useContext(AuthContext);
  const createCartItem = useCreateAddtoCardProducts();

  const { data: wish } = useGetWishList();
  const createWishList = useToggleWishLList();

  // সার্ভার থেকে আসা wishlist ডকুমেন্ট (userId + productId)
  const wishLister = wish?.data?.items || wish?.data?.data?.items || [];

  // populate করা থাকলে _id, না থাকলে সরাসরি মান
  const getId = (value) => {
    
    return  String(value?._id || value?.id || value || "");
  }
  

  // প্রতিটি আইটেমের জন্য "userId_productId" কী
  const wishedKeys = new Set(
    wishLister.map((item) => `${getId(item?.userId)}_${getId(item?.productId)}`)
  );

  console.log("user:", user);
  console.log("wishLister:", wishLister);

  const toggleWishlistClicker = async (id) => {
    try {
      await createWishList.mutateAsync({ productId: id });
    } catch (err) {
      console.log(err);
    }
  };

  const handleAddtoCart = async (userId, productId, price) => {
    try {
      await createCartItem.mutateAsync({ userId, productId, price });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <section className="w-full bg-white px-4 py-10 sm:px-6 lg:px-8">
      {/* ================= HEADER ================= */}
      <div className="mb-5 flex items-end justify-between">
        <div>
          <p className="mb-2 text-[10px] font-medium uppercase tracking-[1.5px] text-gray-500">
            Trending
          </p>

          <h2 className="text-[18px] font-black uppercase leading-none tracking-[-0.8px] sm:text-[20px]">
            Most Wanted
          </h2>
        </div>

        {/* Filters */}
        <div className="hidden items-center sm:flex">
          {["ALL", "NEW", "SALE", "BESTSELLER"].map((filter, index) => (
            <button
              key={filter}
              className={`
                h-[25px]
                border
                border-black
                px-3
                text-[9px]
                font-semibold
                uppercase
                tracking-[0.8px]
                transition
                hover:bg-black
                hover:text-white
                ${index !== 0 ? "-ml-px" : ""}
                ${index === 0 ? "bg-black text-white" : "bg-white text-black"}
              `}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* ================= PRODUCT GRID ================= */}
      <div className="grid grid-cols-1 border-l border-t border-black sm:grid-cols-2 lg:grid-cols-3">
        {data?.data?.products.map((product) => {
          // প্রতিটি কার্ডের নিজস্ব key ও liked
          const key = `${getId(user)}_${getId(product._id)}`;
          
          const liked = wishedKeys.has(key);
          console.log(liked,"this is liked")

          return (
            <article
              key={product._id}
              className="
                group
                relative
                border-b
                border-r
                border-black
                bg-white
              "
            >
              {/* ================= IMAGE ================= */}
              <div className="relative aspect-[1.7/1] overflow-hidden bg-[#f5f5f5]">
                {/* Badge */}
                {product?.isNewProduct === true && (
                  <span
                    className="
                      absolute
                      left-2
                      top-2
                      z-10
                      bg-black
                      px-2
                      py-[3px]
                      text-[9px]
                      font-bold
                      uppercase
                      tracking-[0.5px]
                      text-white
                    "
                  >
                    New
                  </span>
                )}

                {/* Wishlist */}
                <button
                  onClick={() => toggleWishlistClicker(product._id)}
                  className={`
                    absolute
                    right-2
                    top-2
                    z-10
                    flex
                    h-[24px]
                    w-[24px]
                    items-center
                    justify-center
                    border
                    border-black
                    bg-white
                    transition-all
                    duration-300
                    ease-out
                    hover:bg-black
                    hover:text-white
                    group-hover:translate-y-0
                    group-hover:scale-100
                    group-hover:opacity-100
                    ${
                      liked
                        ? "translate-y-0 scale-100 opacity-100"
                        : "-translate-y-2 scale-50 opacity-0"
                    }
                  `}
                >
                  <Heart
                    size={13}
                    strokeWidth={1.5}
                    className={`transition-transform duration-300 active:scale-125 ${
                      liked ? "fill-red-500 text-red-500" : ""
                    }`}
                  />
                </button>

                {/* Product Image */}
                <img
                  src={product.imageArray[0]}
                  alt={product?.title || "product image"}
                  className="
                    h-full
                    w-full
                    object-cover
                    transition
                    duration-500
                    group-hover:scale-105
                  "
                />
              </div>

              {/* ================= PRODUCT INFO ================= */}
              <div className="min-h-[80px] p-3">
                {/* Brand */}
                <p
                  className="
                    text-[15px]
                    font-medium
                    uppercase
                    tracking-[1px]
                    text-gray-500
                  "
                >
                  {product.brand}
                </p>

                {/* Product Name */}
                <Link to={`/shop/product-details/${product?._id}`}>
                  <h3
                    className="
                      mt-1
                      text-[20px]
                      font-bold
                      leading-tight
                      text-black
                      cursor-pointer
                    "
                  >
                    {product?.title}
                  </h3>
                </Link>

                {/* Price + Button */}
                <div className="mt-3 flex items-end justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-black">
                      {product?.price}
                    </span>

                    {product.comparePrice && (
                      <span className="text-[10px] text-gray-400 line-through">
                        {product?.comparePrice}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() =>
                      handleAddtoCart(user, product._id, product?.price)
                    }
                    className="
                      h-[24px]
                      min-w-[147px]
                      border
                      border-black
                      px-2
                      text-[9px]
                      font-semibold
                      uppercase
                      tracking-[0.5px]
                      transition
                      hover:bg-black
                      hover:text-white
                    "
                  >
                    ADD →
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* ================= MOBILE FILTERS ================= */}
      <div className="mt-4 flex w-full sm:hidden">
        {["ALL", "NEW", "SALE", "BESTSELLER"].map((filter, index) => (
          <button
            key={filter}
            className={`
              h-[28px]
              flex-1
              border
              border-black
              text-[9px]
              font-semibold
              uppercase
              tracking-[0.7px]
              ${index !== 0 ? "-ml-px" : ""}
            `}
          >
            {filter}
          </button>
        ))}
      </div>
    </section>
  );
};

export default MostWanted;
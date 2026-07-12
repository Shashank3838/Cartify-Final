import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("wishlist")) || [];
    setWishlist(stored);
  }, []);

  const removeFromWishlist = (id) => {
    const updated = wishlist.filter((item) => item._id !== id);
    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen

bg-[#f5f5f7]

px-4 sm:px-6

py-10

pt-36">
      <h2 className="text-3xl
md:text-5xl

font-black

mb-10">❤️ My Wishlist</h2>

      {wishlist.length === 0 ? (
        <div
  className="
  flex flex-col
  items-center
  justify-center
  mt-24
"
>

  <div
    className="
    w-28 h-28
    md:w-40 md:h-40

    rounded-full

    bg-white

    flex items-center
    justify-center

    shadow-[0_20px_60px_rgba(0,0,0,0.12)]

    text-6xl
  "
  >
    ❤️
  </div>

  <h2
    className="
    mt-8
    text-2xl md:text-4xl
    font-black
    "
  >
    Your Wishlist is Empty
  </h2>

  <p className="mt-3 text-gray-500">
    Save products you love.
  </p>

  <button
    onClick={() => navigate("/")}

    className="
    mt-8

    px-8 py-4

    rounded-2xl

    bg-black

    text-white

    font-bold

    hover:scale-105

    transition
    "
  >
    Explore Products 🚀
  </button>

</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {wishlist.map((p) => (
            <div
              key={p._id}
              onClick={() => navigate(`/product/${p._id}`)}
              className="relative bg-white rounded-[28px] overflow-hidden
              shadow-[0_20px_60px_rgba(0,0,0,0.08)] hover:shadow-xl transition-all duration-300
              hover:-translate-y-2 flex flex-col cursor-pointer"
            >

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeFromWishlist(p._id);
                }}
                className="absolute top-4 right-4 text-red-500 text-2xl"
              >
                ❌
              </button>

              <div className="h-52 w-full overflow-hidden">
                <img
                  src={p.image || "https://via.placeholder.com/300"}
                  alt={p.name}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-4 flex flex-col flex-grow">
                <h3 className="font-semibold text-lg text-gray-800">
                  {p.name}
                </h3>

                <p className="text-2xl font-black font-bold mt-2">
                  ₹{p.price}
                </p>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(p);
                  }}
                  className="mt-auto w-full py-3 rounded-xl
                  bg-black text-white text-sm
                  hover:scale-[1.03] transition"
                >
                  Add to Cart 🛒
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;
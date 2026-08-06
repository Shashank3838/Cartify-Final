import { useEffect, useState } from "react";
import toast from "react-hot-toast";

function Inventory() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
const approvedProducts = products.filter(
  (p) => p.status === "approved"
).length;

const pendingProducts = products.filter(
  (p) => p.status === "pending"
).length;

const rejectedProducts = products.filter(
  (p) => p.status === "rejected"
).length;
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/products/admin`,
        {
          headers: {
            Authorization:
              "Bearer " + localStorage.getItem("token"),
          },
        }
      );

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message);
        return;
      }

      setProducts(data);
    } catch {
      toast.error("Server Error");
    }
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f5f7fb] pt-32 md:pt-36
px-4 md:px-10
pb-8 md:pb-10">

      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-[28px] md:rounded-3xl
p-5 md:p-8 shadow-lg mb-8">

  <h1 className="text-3xl md:text-5xl font-black">
    📦 Inventory Management
  </h1>

  <p className="text-gray-600
mt-3
text-base md:text-lg">
    Manage and monitor all marketplace inventory from one place.
  </p>

  <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-8">

    <div className="bg-white rounded-[24px] md:rounded-2xl
p-4 md:p-5 shadow">
      <p className="text-gray-500 text-sm">Total Products</p>
      <h2 className="text-2xl md:text-3xl font-black mt-2">
        {products.length}
      </h2>
    </div>

    <div className="bg-white rounded-[24px] md:rounded-2xl
p-4 md:p-5 shadow">
      <p className="text-green-600 text-sm font-semibold">
        Approved
      </p>
      <h2 className="text-2xl md:text-3xl font-black mt-2">
        {approvedProducts}
      </h2>
    </div>

    <div className="bg-white rounded-[24px] md:rounded-2xl
p-4 md:p-5 shadow">
      <p className="text-yellow-600 text-sm font-semibold">
        Pending
      </p>
      <h2 className="text-2xl md:text-3xl font-black mt-2">
        {pendingProducts}
      </h2>
    </div>

    <div className="bg-white rounded-[24px] md:rounded-2xl
p-4 md:p-5 shadow">
      <p className="text-red-600 text-sm font-semibold">
        Rejected
      </p>
      <h2 className="text-2xl md:text-3xl font-black mt-2">
        {rejectedProducts}
      </h2>
    </div>

  </div>

</div>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
        className="w-full mb-8 p-3 md:p-4
rounded-[24px] md:rounded-2xl
border"
      />

      <div className="grid
grid-cols-1
md:grid-cols-2
xl:grid-cols-3
gap-6">

        {filteredProducts.map((product)=>(

          <div
            key={product._id}
            className="bg-white rounded-[28px] md:rounded-3xl
shadow-lg
p-5 md:p-6"
          >

            <img
              src={product.image}
              alt={product.name}
              className="w-full h-52 md:h-56 rounded-[20px] md:rounded-2xl object-cover"
            />

            <h2 className="text-xl md:text-2xl font-black mt-5">
              {product.name}
            </h2>

            
            <span
className="
inline-block
mt-3
px-3
py-1
rounded-xl md:rounded-full
bg-gray-100
text-gray-700
font-semibold
text-sm
"
>

📦 {product.category}

</span>

            <p className="text-3xl md:text-4xl font-black mt-4">
              ₹{product.price}
            </p>

            <div className="mt-4 md:mt-5
space-y-2">

              <p>
                <b>Seller :</b> {product.seller?.name}
              </p>

             <div className="mt-3">

{product.status === "approved" && (

<span
className="
px-4
py-2
rounded-xl md:rounded-full
bg-green-100
text-green-700
font-bold
text-sm
"
>

🟢 Approved

</span>

)}

{product.status === "pending" && (

<span
className="
px-4
py-2
rounded-xl md:rounded-full
bg-yellow-100
text-yellow-700
font-bold
text-sm
"
>

🟡 Pending

</span>

)}

{product.status === "rejected" && (

<span
className="
px-4
py-2
rounded-xl md:rounded-full
bg-red-100
text-red-700
font-bold
text-sm
"
>

🔴 Rejected

</span>

)}

</div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Inventory;
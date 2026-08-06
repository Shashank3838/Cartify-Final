import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import toast from "react-hot-toast";

function AdminDashboard() {
const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [view, setView] = useState("products");
  const [selectedSeller, setSelectedSeller] = useState(null);
  const [error, setError] = useState(null);

  // FETCH PRODUCTS
  const fetchProducts = async () => {

    try {

      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/products/admin`,
        {
          headers: {
            Authorization:
              "Bearer " +
              localStorage.getItem("token"),
          },
        }
      );

      const data = await res.json();

      if (!res.ok) {

        setError(
          data.message ||
            "Failed to fetch products"
        );

        setProducts([]);

        toast.error(
          data.message ||
            "Failed to fetch products ❌"
        );

        return;
      }

      setProducts(Array.isArray(data) ? data : []);

    } catch {

      setError("Server error");

      setProducts([]);

      toast.error("Server error ❌");
    }
  };

  // APPROVE / REJECT
  const updateProductStatus = async (
    id,
    type
  ) => {

    try {

      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/products/${id}/${type}`,
        {
          method: "PUT",

          headers: {
            Authorization:
              "Bearer " +
              localStorage.getItem("token"),
          },
        }
      );

      const data = await res.json();

      if (!res.ok) {

        toast.error(
          data.message ||
            "Action failed ❌"
        );

        return;
      }

      toast.success(
        data.message ||
          "Product updated successfully 🎉"
      );

      fetchProducts();

    } catch {

      toast.error(
        "Something went wrong ❌"
      );
    }
  };

  // FETCH ORDERS
  const fetchOrders = async () => {

    try {

      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/orders`,
        {
          headers: {
            Authorization:
              "Bearer " +
              localStorage.getItem("token"),
          },
        }
      );

      const data = await res.json();

      if (!res.ok) {

        setError(
          data.message ||
            "Failed to fetch orders"
        );

        setOrders([]);

        toast.error(
          data.message ||
            "Failed to fetch orders ❌"
        );

        return;
      }

      setOrders(Array.isArray(data) ? data : []);

    } catch {

      setError("Server error");

      setOrders([]);

      toast.error("Server error ❌");
    }
  };

  // UPDATE ORDER STATUS
  const updateOrderStatus = async (
    id,
    status
  ) => {

    try {

      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/orders/${id}/status`,
        {
          method: "PUT",

          headers: {
            "Content-Type":
              "application/json",

            Authorization:
              "Bearer " +
              localStorage.getItem("token"),
          },

          body: JSON.stringify({
            status,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {

        toast.error(
          data.message ||
            "Order update failed ❌"
        );

        return;
      }

      toast.success(
        data.message ||
          "Order updated successfully 🚀"
      );

      fetchOrders();

    } catch {

      toast.error(
        "Something went wrong ❌"
      );
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {

    if (view === "orders") {
      fetchOrders();
    }

  }, [view]);

  // STATS
  const approvedProducts =
    products.filter(
      (p) => p.status === "approved"
    ).length;

  const pendingProducts =
    products.filter(
      (p) => p.status === "pending"
    ).length;

  const rejectedProducts =
    products.filter(
      (p) => p.status === "rejected"
    ).length;

  const totalRevenue =
    orders.reduce(
      (acc, order) =>
        acc + Number(order.totalPrice || 0),
      0
    );

  return (

    <div
      className="min-h-screen
      bg-[#f5f7fb]
     px-4 md:px-6

pb-8

pt-32 md:pt-36"
    >

      <div className="max-w-7xl mx-auto">

        {/* HERO */}
        <div
          className="relative overflow-hidden
          rounded-[28px] md:rounded-[40px]
          bg-gradient-to-br
          from-black via-gray-900 to-purple-950
          px-5 md:px-10

py-8 md:py-16 mb-12
          shadow-[0_20px_80px_rgba(0,0,0,0.25)]"
        >

          <div
            className="absolute
            top-0 right-0
            w-[350px] h-[350px]
            bg-purple-500/20
            blur-[120px]
            rounded-full"
          />
<div
  className="
  absolute
  bottom-0
  left-0

  w-[300px]
  h-[300px]

  bg-blue-500/10

  blur-[120px]

  rounded-full
"
/>
          <div className="relative z-10">

            <p
              className="uppercase
              tracking-[2px] md:tracking-[6px]
              text-sm text-gray-400
              font-semibold mb-5"
            >
              Cartify Control Center
            </p>

            <h1
              className="text-3xl md:text-7xl
              font-black text-white"
            >
              Admin Dashboard 👑
            </h1>

            <p
              className="text-gray-300
              text-base md:text-lg

mt-4 md:mt-6

max-w-2xl

leading-7 md:leading-8"
            >
              Monitor platform products,
              approvals, orders and
              ecommerce activity.
            </p>
            <div
  className="
  mt-8

  inline-flex
  items-center
  gap-4

  bg-white/10
  backdrop-blur-md

  px-4 md:px-6

py-3 md:py-4

  rounded-2xl
"
>

  <div
    className="
    w-4 h-4

    bg-green-400

    rounded-full

    animate-pulse
  "
  />

  <div>

    <p
      className="
      text-white
      font-bold
    "
    >
      Administrator Online
    </p>

    <p
      className="
      text-gray-300
      text-sm
    "
    >
      Monitoring Marketplace
    </p>

  </div>

</div>
          </div>
        </div>

        {/* STATS */}
        <div
          className="grid grid-cols-1
          sm:grid-cols-2 lg:grid-cols-4
          gap-6 mb-10"
        >

          {[
            {
              title: "Approved",
              value: approvedProducts,
              icon: "✅",
            },

            {
              title: "Pending",
              value: pendingProducts,
              icon: "⏳",
            },

            {
              title: "Rejected",
              value: rejectedProducts,
              icon: "❌",
            },

            {
              title: "Revenue",
              value: `₹${totalRevenue}`,
              icon: "💰",
            },

          ].map((item, i) => (

            <div
              key={i}

              className="bg-white
            rounded-[24px] md:rounded-[30px]
              p-5 md:p-7 shadow-lg
              hover:-translate-y-2
              hover:shadow-2xl
              transition-all
              duration-500"
            >

              <div
                className="flex
                items-center
                justify-between"
              >

                <div>

                  <p className="text-gray-500">
                    {item.title}
                  </p>

                  <h2
                    className="text-3xl md:text-4xl
                    font-black mt-3"
                  >
                    {item.value}
                  </h2>
                </div>

                <div
                  className="w-14 h-14 md:w-16 md:h-16
                  rounded-2xl
                  bg-black text-white
                  flex items-center
                  justify-center
                  text-3xl"
                >
                  {item.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

{/* MARKETPLACE INSIGHTS */}
<div
  className="
  bg-gradient-to-br
  from-blue-50
  to-indigo-50

  rounded-[28px] md:rounded-[35px]
 p-5 md:p-8
  mb-10

  border border-blue-100
"
>

  <p
    className="
    uppercase tracking-[4px]
    text-xs text-gray-400
    font-bold
  "
  >
    Marketplace Overview
  </p>

  <h2
    className="
   text-2xl md:text-3xl font-black
    mt-2 mb-6
  "
  >
    Platform Insights 📊
  </h2>

  <div
  className="
  grid
  grid-cols-2
  md:grid-cols-4
  gap-4
"
>

    <div className="bg-white rounded-2xl p-4">
      📦 Products
      <div className="text-2xl font-black">
        {products.length}
      </div>
    </div>

    <div className="bg-white rounded-2xl p-4">
      ✅ Approved
      <div className="text-2xl font-black">
        {approvedProducts}
      </div>
    </div>

    <div className="bg-white rounded-2xl p-4">
      ⏳ Pending
      <div className="text-2xl font-black">
        {pendingProducts}
      </div>
    </div>

    <div className="bg-white rounded-2xl p-4">
      💰 Revenue
      <div className="text-2xl font-black">
        ₹{totalRevenue}
      </div>
    </div>

  </div>

</div>

<div
  className="
  bg-white
 rounded-[28px] md:rounded-[35px]
p-5 md:p-8
  mb-10
  shadow-lg
"
>

  <p
    className="
    uppercase tracking-[4px]
    text-xs text-gray-400
    font-bold
  "
  >
    Live Platform Activity
  </p>

  <h2
    className="
   text-2xl md:text-3xl font-black
    mt-2 mb-6
  "
  >
    Recent Activity ⚡
  </h2>

  <div className="space-y-4">

    <div className="bg-gray-50 rounded-2xl p-4">
      📦 Total Products:
      <span className="font-black ml-2">
        {products.length}
      </span>
    </div>

    <div className="bg-gray-50 rounded-2xl p-4">
      🧾 Total Orders:
      <span className="font-black ml-2">
        {orders.length}
      </span>
    </div>

    <div className="bg-gray-50 rounded-2xl p-4">
      💰 Revenue:
      <span className="font-black ml-2">
        ₹{totalRevenue}
      </span>
    </div>

  </div>

</div>
<div
  className="
  bg-white

 rounded-[28px] md:rounded-[35px]

 p-5 md:p-8

  mb-10

  shadow-lg
"
>

  <h2
    className="
  text-2xl md:text-3xl font-black
    mb-6
  "
  >
    Platform Achievements 🏆
  </h2>

  <div
    className="
    grid
    grid-cols-2 md:grid-cols-4
    gap-4
  "
  >

    <div className="bg-yellow-50 p-5 rounded-2xl">
      🏆 Products Managed
      <h3 className="text-2xl font-black mt-2">
        {products.length}
      </h3>
    </div>

    <div className="bg-green-50 p-5 rounded-2xl">
      💰 Revenue Generated
      <h3 className="text-2xl font-black mt-2">
        ₹{totalRevenue}
      </h3>
    </div>

    <div className="bg-blue-50 p-5 rounded-2xl">
      📦 Approved Products
      <h3 className="text-2xl font-black mt-2">
        {approvedProducts}
      </h3>
    </div>

    <div className="bg-purple-50 p-5 rounded-2xl">
      🚀 Marketplace Active
      <h3 className="text-2xl font-black mt-2">
        Live
      </h3>
    </div>

  </div>

</div>
        {/* TOGGLE */}
        <div
          className="flex
flex-col sm:flex-row
gap-4
          mb-10"
        >
{/* MARKETPLACE HEALTH */}

<div
  className="
  bg-gradient-to-br
  from-green-50
  to-emerald-50

  rounded-[28px] md:rounded-[35px]

  p-5 md:p-8

  mb-10

  border border-green-100
"
>

  <p
    className="
    uppercase tracking-[4px]
    text-xs text-gray-400
    font-bold
    mb-2
  "
  >
    Platform Status
  </p>

 <h2
  className="
  text-2xl md:text-3xl font-black
  mb-6
"
>
    Marketplace Health 🟢
  </h2>

  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

    <div className="bg-white p-5 rounded-2xl">
      <p className="text-gray-500">
        Products
      </p>

      <h3 className="text-2xl font-black">
        {products.length}
      </h3>
    </div>

    <div className="bg-white p-5 rounded-2xl">
      <p className="text-gray-500">
        Orders
      </p>

      <h3 className="text-2xl font-black">
        {orders.length}
      </h3>
    </div>

    <div className="bg-white p-5 rounded-2xl">
      <p className="text-gray-500">
        Approval Rate
      </p>

      <h3 className="text-2xl font-black">
        {products.length > 0
          ? Math.round(
              (approvedProducts /
                products.length) *
                100
            )
          : 0}
        %
      </h3>
    </div>

    <div className="bg-white p-5 rounded-2xl">
      <p className="text-gray-500">
        Status
      </p>

      <h3
        className="
        text-2xl font-black
        text-green-600
      "
      >
        Online
      </h3>
    </div>

  </div>

</div>
          <button
            onClick={() =>
              setView("products")
            }

            className={`w-full sm:w-auto
px-6 md:px-7
py-3
            rounded-2xl
            font-bold transition-all

            ${
              view === "products"
                ? "bg-black text-white shadow-xl"
                : "bg-white hover:bg-gray-100"
            }`}
          >
            Products 📦 ({products.length})
          </button>

          <button
            onClick={() =>
              setView("orders")
            }

            className={`w-full sm:w-auto
px-6 md:px-7
py-3
            rounded-2xl
            font-bold transition-all

            ${
              view === "orders"
                ? "bg-black text-white shadow-xl"
                : "bg-white hover:bg-gray-100"
            }`}
          >
            Orders 🧾 ({orders.length})
          </button>
          <button
  onClick={() => setView("seller-management")}
  className={`w-full sm:w-auto
px-6 md:px-7
py-3 rounded-2xl font-bold transition-all ${
    view === "seller-management"
      ? "bg-black text-white shadow-xl"
      : "bg-white hover:bg-gray-100"
  }`}
>
  Seller Management 👨‍💼
</button>


        <button
  onClick={() => window.location.href = "/inventory"}
  
className="w-full sm:w-auto
px-6 md:px-7
py-3 rounded-2xl font-bold transition-all bg-white hover:bg-gray-100"
>
  Inventory Manager 📦
</button>
<button
  onClick={() => navigate("/admin/add-product")}
  className="
  w-full sm:w-auto
px-6 md:px-7
py-3
  rounded-2xl
  font-bold
  transition-all
  bg-green-500
  text-white
  hover:bg-green-600
  "
>
  Add Product ➕
</button>

        </div>

        {/* ERROR */}
        {error && (

          <div
            className="bg-red-100
            text-red-700
            px-5 py-4
            rounded-2xl
            mb-8 font-semibold"
          >
            ⚠️ {error}
          </div>
        )}

        {/* PRODUCTS */}
        {view === "products" && (

          products.length === 0 ? (

            <div
              className="bg-white
             rounded-[24px] md:rounded-[30px]
              p-8 md:p-16 text-center
              shadow-lg"
            >

              <h2
                className="text-3xl
                font-black"
              >
                No Products Found 😴
              </h2>

            </div>

          ) : (

            <div className="space-y-8">

              {[...products]
  .reverse()
  .map((p) => (

                <div
                  key={p._id}

                  className="bg-white
                 rounded-[28px] md:rounded-[35px]
                  p-5 md:p-7 shadow-lg
                  hover:shadow-2xl
                  hover:-translate-y-2
                  transition-all
                  duration-500"
                >

                  <div
                    className="flex
                    flex-col lg:flex-row
                    gap-8"
                  >

                    {/* IMAGE */}
                    <div
                      className="w-full
                    lg:w-72
h-56 md:h-72
                      rounded-[30px]
                      overflow-hidden"
                    >

                      {p.image && (

                        <img
                          src={p.image}
                          alt={p.name}

                          className="w-full
                          h-full object-cover
                          hover:scale-110
                          transition-transform
                          duration-700"
                        />
                      )}
                    </div>

                    {/* CONTENT */}
                    <div
                      className="flex-1
                      flex flex-col
                      justify-between"
                    >

                      <div>

                        <div
                          className="flex
                          flex-wrap gap-3 mb-5"
                        >

                          {p.status ===
                            "approved" && (

                            <span
                              className="px-4
                              py-2 rounded-full
                              text-sm
                              bg-green-100
                              text-green-700"
                            >
                              Approved ✅
                            </span>
                          )}

                          {p.status ===
                            "pending" && (

                            <span
                              className="px-4
                              py-2 rounded-full
                              text-sm
                              bg-yellow-100
                              text-yellow-700"
                            >
                              Pending ⏳
                            </span>
                          )}

                          {p.status ===
                            "rejected" && (

                            <span
                              className="px-4
                              py-2 rounded-full
                              text-sm
                              bg-red-100
                              text-red-700"
                            >
                              Rejected ❌
                            </span>
                          )}
                        </div>

                        <h2
                          className="text-3xl md:text-4xl
font-black"
                        >
                          {p.name}
                        </h2>

                        <p
                          className="text-3xl md:text-5xl
                          font-black mt-5"
                        >
                          ₹{p.price}
                        </p>

                        <p
                          className="text-gray-500
                          leading-8 mt-6"
                        >
                          {p.description}
                        </p>
                      </div>

                      {/* BUTTONS */}
                      <div
                        className="flex
                        
flex-col sm:flex-row
gap-4 mt-8"
                      >

                        {p.status !==
                          "approved" && (

                          <button
                            onClick={() =>
                              updateProductStatus(
                                p._id,
                                "approve"
                              )
                            }

                            className="w-full sm:w-auto
px-6 md:px-7
                            py-4 rounded-2xl
                            bg-green-500
                            text-white
                            font-bold
                            hover:scale-105
                            hover:bg-green-600
                            transition-all
                            duration-300"
                          >
                            Approve ✅
                          </button>
                        )}

                        {p.status !==
                          "rejected" && (

                          <button
                            onClick={() =>
                              updateProductStatus(
                                p._id,
                                "reject"
                              )
                            }

                            className="w-full sm:w-auto
px-6 md:px-7
                            py-4 rounded-2xl
                            bg-red-500
                            text-white
                            font-bold
                            hover:scale-105
                            hover:bg-red-600
                            transition-all
                            duration-300"
                          >
                            Reject ❌
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        )}

        {/* ORDERS */}
        {view === "orders" && (

          orders.length === 0 ? (

            <div
              className="bg-white
             rounded-[24px] md:rounded-[30px]
              p-8 md:p-16 text-center
              shadow-lg"
            >

              <h2
                className="text-3xl
                font-black"
              >
                No Orders Yet 😴
              </h2>

            </div>

          ) : (

            <div className="space-y-8">

              {orders.map((o) => (

                <div
                  key={o._id}

                  className="bg-white
                rounded-[28px] md:rounded-[35px]
                p-5 md:p-8 shadow-lg
                  hover:shadow-2xl
                  hover:-translate-y-2
                  transition-all
                  duration-500"
                >

                  <div
                    className="flex
                    flex-col lg:flex-row
                    justify-between
                    gap-8"
                  >

                    <div>

                      <h2
                        className="text-2xl
                        font-black"
                      >
                        Order #{o._id.slice(-6)}
                      </h2>

                      <p
                        className="text-3xl md:text-5xl
                        font-black mt-4"
                      >
                        ₹{o.totalPrice}
                      </p>

                      <div
                        className="flex
                        flex-wrap gap-3 mt-5"
                      >

                       <span
  className={`
  px-4 py-2
  rounded-full

  text-sm
  font-semibold

  ${
    o.status === "delivered"
      ? "bg-green-100 text-green-700"

      : o.status === "shipped"
      ? "bg-blue-100 text-blue-700"

      : o.status === "pending"
      ? "bg-yellow-100 text-yellow-700"

      : o.status === "cancelled"
      ? "bg-red-100 text-red-700"

      : "bg-gray-100 text-gray-700"
  }
`}
>
  {o.status === "delivered" && "🟢 "}
  {o.status === "shipped" && "🔵 "}
  {o.status === "pending" && "🟡 "}
  {o.status === "cancelled" && "🔴 "}

  {o.status}
</span>

                        <span
                          className="px-4 py-2
                          rounded-full
                          bg-black
                          text-white
                          text-sm"
                        >
                          Payment:
                          {o.paymentStatus}
                        </span>
                      </div>

                      {/* PRODUCTS */}
                      <div className="mt-7 space-y-3">

                        {o.products.map(
                          (item, i) => (

                            <div
                              key={i}

                              className="bg-gray-100
                              rounded-2xl
                              px-5 py-4
                              hover:bg-gray-200
                              transition-all"
                            >

                              <div
                               className="flex
flex-col sm:flex-row
justify-between
gap-2"
                              >

                                <span
                                  className="font-semibold"
                                >
                                  {item.name}
                                </span>

                                <span>
                                  ₹{item.price}
                                  ×
                                  {item.quantity}
                                </span>
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    </div>

                    {/* ACTIONS */}
                    <div
                      className="flex
                      flex-col gap-4
                      lg:w-64"
                    >

                      {(o.status ===
                        "paid" ||

                        o.status ===
                          "pending") &&

                        o.paymentStatus ===
                          "success" && (

                          <button
                            onClick={() =>
                              updateOrderStatus(
                                o._id,
                                "shipped"
                              )
                            }

                            className="w-full
                            py-4 rounded-2xl
                            bg-blue-500
                            text-white
                            font-bold
                            hover:scale-105
                            hover:bg-blue-600
                            transition-all
                            duration-300"
                          >
                            Mark Shipped 🚚
                          </button>
                        )}

                      {o.status ===
                        "shipped" && (

                        <button
                          onClick={() =>
                            updateOrderStatus(
                              o._id,
                              "delivered"
                            )
                          }

                          className="w-full
                          py-4 rounded-2xl
                          bg-green-600
                          text-white
                          font-bold
                          hover:scale-105
                          hover:bg-green-700
                          transition-all
                          duration-300"
                        >
                          Mark Delivered ✅
                        </button>
                      )}

                      {o.status ===
                        "cancelled" && (

                        <div
                          className="bg-red-100
                          text-red-700
                          rounded-2xl
                          py-4 text-center
                          font-bold"
                        >
                          Cancelled ❌
                        </div>
                      )}

                      {o.paymentStatus !==
                        "success" &&

                        o.status !==
                          "cancelled" && (

                          <div
                            className="bg-gray-100
                            rounded-2xl
                            py-4 text-center"
                          >
                            Waiting For Payment...
                          </div>
                        )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        )}
  {/* SELLER MANAGEMENT */}

{view === "seller-management" && (

<div
className="
bg-white
rounded-[28px] md:rounded-[35px]
p-5 md:p-8
shadow-lg
"
>

<h2
className="
text-3xl md:text-4xl
font-black
mb-8
"
>
Seller Management 👨‍💼
</h2>

<div
className="
overflow-x-auto
"
>

<table
className="
w-full
"
>

<thead>

<tr
className="
border-b
"
>

<th className="text-left py-4">
Seller
</th>

<th className="text-left py-4">
Email
</th>

<th className="text-center py-4">
Products
</th>

<th className="text-center py-4">
Approved
</th>

<th className="text-center py-4">
Pending
</th>

<th className="text-center py-4">
Rejected
</th>

<th className="text-center py-4">
Action
</th>

</tr>

</thead>

<tbody>

{Object.values(

products.reduce((acc, product) => {

const seller = product.seller;

if (!seller) return acc;

if (!acc[seller._id]) {

acc[seller._id] = {

...seller,

products: 0,

approved: 0,

pending: 0,

rejected: 0,

};

}

acc[seller._id].products++;

if (product.status === "approved")
acc[seller._id].approved++;

if (product.status === "pending")
acc[seller._id].pending++;

if (product.status === "rejected")
acc[seller._id].rejected++;

return acc;

}, {})

).map((seller)=>(

<tr
key={seller._id}
className="
border-b
"
>

<td className="py-5">
{seller.name}
</td>

<td>
{seller.email}
</td>

<td className="text-center">
{seller.products}
</td>

<td className="text-center">
{seller.approved}
</td>

<td className="text-center">
{seller.pending}
</td>

<td className="text-center">
{seller.rejected}
</td>

<td className="text-center">

<button
onClick={()=>{
setSelectedSeller(seller);
setView("seller-listings");
}}
className="
bg-black
text-white
px-5
py-2
rounded-xl
hover:bg-gray-800
"
>
View Listings
</button>

</td>

</tr>

))

}

</tbody>

</table>

</div>

</div>

)}
{/* SELLER LISTINGS */}

{view === "seller-listings" && selectedSeller && (

<div className="bg-white
rounded-[28px] md:rounded-[35px]
p-5 md:p-8 shadow-lg">

<div className="flex
flex-col md:flex-row
gap-5
md:items-center
justify-between mb-8">

<div>

<h2 className="text-3xl md:text-4xl font-black">
{selectedSeller.name}
</h2>

<p className="text-gray-500">
{selectedSeller.email}
</p>

</div>

<button
onClick={() => setView("seller-management")}
className="bg-black text-white px-5 py-3 rounded-xl"
>
← Back
</button>

</div>

<div className="space-y-6">

{products

.filter(
(product)=>
product.seller?._id === selectedSeller._id
)

.map((product)=>(

<div
key={product._id}
className="border
rounded-2xl
p-5 md:p-6
flex
flex-col sm:flex-row
gap-5
sm:items-center
justify-between"
>

<div>

<h2 className="text-xl md:text-2xl font-bold">
{product.name}
</h2>

<p className="text-gray-500 mt-2">
₹{product.price}
</p>

<p className="mt-2">
Status :
<b> {product.status}</b>
</p>

</div>

<img
src={product.image}
alt={product.name}
className="w-20 h-20 md:w-24 md:h-24 rounded-xl object-cover"
/>

</div>

))

}

</div>

</div>

)}
      </div>
    </div>
  );
}

export default AdminDashboard;
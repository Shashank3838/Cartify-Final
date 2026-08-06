import { useEffect, useState } from "react";
import toast from "react-hot-toast";

function Accounts() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/orders`,
        {
          headers: {
            Authorization:
              "Bearer " + localStorage.getItem("token"),
          },
        }
      );

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Failed to fetch orders");
        return;
      }

      setOrders(data);
    } catch (err) {
      console.log(err);
      toast.error("Server Error");
    }
  };
const successfulOrders = orders.filter(
  (order) => order.paymentStatus === "success"
);

const totalRevenue = successfulOrders.reduce(
  (sum, order) => sum + order.totalPrice,
  0
);

const averageOrder =
  successfulOrders.length > 0
    ? Math.round(totalRevenue / successfulOrders.length)
    : 0;
    const filteredOrders = orders.filter((order) =>
  (order.user?.name || "")
    .toLowerCase()
    .includes(search.toLowerCase())
);

  return (
    <div className="min-h-screen bg-[#f5f7fb] pt-36
px-4 md:px-10
pb-8 md:pb-10">

      {/* HERO */}
      <div
        className="
        
       rounded-[28px] md:rounded-[40px]
        overflow-hidden
        bg-gradient-to-br
        from-[#0b1220]
        via-[#111827]
        to-[#4c1d95]
        text-white
        p-6 md:p-14
        shadow-2xl
        mb-10
      "
      >
        <p className="uppercase tracking-[2px] md:tracking-[8px] text-gray-300 text-sm">
          ONESIGHT FINANCE CENTER
        </p>

        <h1 className="text-3xl md:text-6xl font-black mt-4">
          Accounts & Transactions 💰
        </h1>

        <p className="text-gray-300 mt-5 text-base md:text-xl">
          Monitor every payment, revenue, orders and marketplace earnings.
        </p>

        <div
          className="
          mt-8
          inline-flex
          items-center
          gap-3
          bg-white/10
          rounded-2xl
         px-4 md:px-6
py-3 md:py-4
        "
        >
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>

          <div>
            <h3 className="font-bold">
              Finance Dashboard Live
            </h3>

            <p className="text-gray-300 text-sm">
              Tracking marketplace revenue
            </p>
          </div>
        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-6 mb-10">

        <div className="bg-white rounded-[24px] md:rounded-3xl shadow-xl p-7">
          <p className="text-gray-500">Total Revenue</p>
          <h2 className="text-2xl md:text-5xl font-black mt-3">
           ₹{totalRevenue.toLocaleString()}
          </h2>
        </div>

        <div className="bg-white rounded-[24px] md:rounded-3xl shadow-xl p-7">
          <p className="text-gray-500">Total Orders</p>
          <h2 className="text-2xl md:text-5xl font-black mt-3">
            {orders.length}
          </h2>
        </div>

        <div className="bg-white rounded-[24px] md:rounded-3xl shadow-xl p-5 md:p-7">
          <p className="text-gray-500">Successful Payments</p>
          <h2 className="text-2xl md:text-5xl font-black mt-3">
            {successfulOrders.length}
          </h2>
        </div>

        <div className="bg-white rounded-[24px] md:rounded-3xl shadow-xl p-5 md:p-7">
          <p className="text-gray-500">Average Order</p>
          <h2 className="text-2xl md:text-5xl font-black mt-3">
            ₹{averageOrder.toLocaleString()}
          </h2>
        </div>

      </div>
<div className="bg-white rounded-[24px]
md:rounded-3xl

shadow-xl

p-4 md:p-8">

  <div className="flex

flex-col md:flex-row

items-start md:items-center

gap-4

justify-between mb-6">

   <h2 className="text-2xl md:text-3xl font-black">
      Recent Transactions 💳
    </h2>

   <input
  type="text"
  placeholder="Search Customer..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="border rounded-xl px-4 py-3 w-full md:w-80 outline-none focus:ring-2 focus:ring-indigo-500"
/>

  </div>
<div className="overflow-x-auto">

<table className="w-full">



<thead>
  <tr className="border-b">
    <th className="text-left py-4">#</th>
    <th className="text-left py-4">Customer</th>
    <th className="text-left py-4">Amount</th>
    <th className="text-left py-4">Payment</th>
    <th className="text-left py-4">Status</th>
    <th className="text-left py-4">Date</th>
  </tr>
</thead>

<tbody>

  {filteredOrders.map((order, index) => (

    <tr
      key={order._id}
      className="border-b hover:bg-gray-50 transition"
    >

      <td className="py-5 font-bold">
        {index + 1}
      </td>

      <td className="py-5 font-semibold">
       
{order.user?.name || "Unknown"}
      </td>

      <td className="font-bold">
        ₹{order.totalPrice.toLocaleString()}
      </td>

      <td>
        Razorpay
      </td>

      <td>
        <span
          className={`px-3 py-1 rounded-full text-sm font-bold ${
            order.paymentStatus === "success"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {order.paymentStatus}
        </span>
      </td>

      <td>
        {new Date(order.createdAt).toLocaleDateString()}
      </td>

    </tr>

  ))}

  {filteredOrders.length === 0 && (
    <tr>
      <td
        colSpan="6"
        className="text-center py-12 text-gray-400 font-semibold"
      >
        No Transactions Found 😴
      </td>
    </tr>
  )}

</tbody>

</table>

</div>
</div>
    </div>
    
  );
}

export default Accounts;
import { useEffect, useState } from "react";

/* 🔥 PREMIUM ORDER TIMELINE */
const OrderTimeline = ({ status }) => {
  const steps = ["pending", "paid", "shipped", "delivered"];
  const labels = ["Ordered", "Paid", "Shipped", "Delivered"];

  const currentStepIndex = steps.indexOf(status);

  return (
    <div className="mt-6">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const isCompleted = index < currentStepIndex;
          const isActive = index === currentStepIndex;

          return (
            <div key={step} className="flex-1 flex flex-col items-center relative">
              
              {index !== 0 && (
                <div
                  className={`absolute top-3 left-[-50%] w-full h-[3px] ${
                    index <= currentStepIndex ? "bg-green-500" : "bg-gray-300"
                  }`}
                />
              )}

              <div
                className={`w-9 h-9
md:w-8 md:h-8 flex items-center justify-center rounded-full text-xs font-bold z-10 transition ${
                  isCompleted
                    ? "bg-green-500 text-white"
                    : isActive
                    ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white scale-110 shadow-lg"
                    : "bg-gray-300 text-gray-600"
                }`}
              >
                {index + 1}
              </div>

              <p className="text-xs mt-2 text-gray-600 text-center">
                {labels[index]}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);
  const [returningId, setReturningId] = useState(null);

  const fetchOrders = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/orders/my-orders`, {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token"),
        },
      });

      const data = await res.json();

      if (!res.ok) {
        setOrders([]);
        return;
      }

      setOrders(Array.isArray(data) ? data : []);
    } catch {
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const cancelOrder = async (id) => {
    setCancellingId(id);
    await fetch(`${import.meta.env.VITE_API_URL}/api/orders/cancel/${id}`, {
      method: "PUT",
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token"),
      },
    });
    fetchOrders();
    setCancellingId(null);
  };

 

const requestReturn = async (id) => {
  setReturningId(id);

  await fetch(
    `${import.meta.env.VITE_API_URL}/api/orders/return/${id}`,
    {
      method: "PUT",
      headers: {
        Authorization:
          "Bearer " + localStorage.getItem("token"),
      },
    }
  );

  fetchOrders();

  setReturningId(null);
};

const totalSpent = orders.reduce(
  (sum, order) => sum + (order.totalPrice || 0),
  0
);

const deliveredOrders = orders.filter(
  (order) => order.status === "delivered"
).length;

const activeOrders = orders.filter(
  (order) =>
    ["pending", "paid", "shipped"].includes(order.status)
).length;



  const statusBadge = (status) => {
    const styles = {
      pending: "bg-yellow-100 text-yellow-700",
      paid: "bg-green-100 text-green-700",
      shipped: "bg-blue-100 text-blue-700",
      delivered: "bg-green-200 text-green-800",
      cancelled: "bg-red-100 text-red-700",
      return_requested: "bg-orange-100 text-orange-700",
      refunded: "bg-purple-100 text-purple-700",
    };

    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status]}`}>
        {
  {
    pending: "⏳ PENDING",
    paid: "💳 PAID",
    shipped: "🚚 SHIPPED",
    delivered: "✅ DELIVERED",
    cancelled: "❌ CANCELLED",
    return_requested: "🔁 RETURN REQUESTED",
    refunded: "💰 REFUNDED",
  }[status]
}
      </span>
    );
  };

  return (
    <div className="pt-40
px-4 md:px-8
pb-8 bg-gray-100 min-h-screen">
      <div
  className="
  bg-gradient-to-r
  from-indigo-900
  via-black
  to-indigo-900

  text-white

  p-5 md:p-8

  rounded-[28px] md:rounded-[35px]

  mb-8 md:mb-10
"
>
  <p className="uppercase tracking-[2px] md:tracking-[4px] text-gray-300">
    Order Center
  </p>

  <h1 className="text-3xl md:text-5xl font-black mt-2">
    My Orders 📦
  </h1>

  <p className="text-gray-300 mt-3">
    Track purchases, deliveries and returns.
  </p>
</div>

<div className="grid grid-cols-2
lg:grid-cols-4 gap-5 mb-10">

  <div className="bg-white p-5 rounded-[24px] md:rounded-3xl shadow-md">
    <p className="text-gray-500 text-sm">
      Total Orders
    </p>

    <h2 className="text-2xl md:text-3xl font-black mt-2">
      {orders.length}
    </h2>
  </div>

  <div className="bg-white p-5 rounded-[24px] md:rounded-3xl shadow-md">
    <p className="text-gray-500 text-sm">
      Total Spent
    </p>

    <h2 className="text-2xl md:text-3xl font-black mt-2">
      ₹{totalSpent}
    </h2>
  </div>

  <div className="bg-white p-5 rounded-[24px] md:rounded-3xl shadow-md">
    <p className="text-gray-500 text-sm">
      Delivered
    </p>

    <h2 className="text-2xl md:text-3xl font-black mt-2 text-green-600">
      {deliveredOrders}
    </h2>
  </div>

  <div className="bg-white p-5 rounded-[24px] md:rounded-3xl shadow-md">
    <p className="text-gray-500 text-sm">
      Active
    </p>

    <h2 className="text-2xl md:text-3xl font-black mt-2 text-blue-600">
      {activeOrders}
    </h2>
  </div>

</div>

      {loading ? (
        <p>Loading...</p>
      ) : orders.length === 0 ? (
       <div
className="
mt-24

text-center
"
>

<div className="text-7xl">
📦
</div>

<h2
className="
mt-6

text-3xl

font-black
"
>
No Orders Yet
</h2>

<p
className="
mt-3

text-gray-500
"
>
Start shopping to see your orders here.
</p>

</div>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            className="bg-white p-4 md:p-6 mb-6 rounded-[24px] md:rounded-[28px] shadow-md hover:shadow-xl transition"
          >

            <div className="flex
flex-col md:flex-row

gap-3

md:gap-0

md:items-center

justify-between mb-4">
              <p className="text-sm text-gray-500">
                Order ID: {order._id.slice(-8)}
              </p>
              <p className="font-black
text-2xl md:text-lg">
                ₹ {order.totalPrice}
              </p>
            </div>

            <div className="mb-2">{statusBadge(order.status)}</div>

            {!["cancelled", "refunded", "return_requested"].includes(order.status) && (
              <OrderTimeline status={order.status} />
            )}

            <div className="mt-4 text-sm text-gray-600">
              Payment:{" "}
              <span className="font-medium">
                {order.paymentStatus}
              </span>
            </div>

            <div className="mt-5 border-t pt-4">
              {order.products?.map((item, index) => (
                <div
  key={index}
  className="
  flex
flex-col sm:flex-row

items-start sm:items-center

justify-between

gap-4

  py-3

  border-b
  last:border-b-0
"
>

  <div className="flex items-center gap-3 md:gap-4">

    <img
      src={
        item.image ||
        item.imageUrl ||
        "/placeholder.png"
      }
      alt={item.name}
      className="
     w-20 h-20
md:w-16 md:h-16

      object-cover

      rounded-xl

      border
    "
    />

    <div>

      <h3
        className="
        font-bold text-base md:text-lg
      "
      >
        {item.name}
      </h3>

      <p
        className="
        text-sm
        text-gray-500
      "
      >
        Quantity: {item.quantity}
      </p>

    </div>

  </div>

  <p
    className="
    font-bold
    text-xl md:text-lg
    "
  >
    ₹ {item.price}
  </p>

</div>
              ))}
            </div>

            <div className="mt-5

flex

flex-col sm:flex-row

gap-3">
              {(order.status === "pending" || order.status === "paid") && (
                <button
                  onClick={() => cancelOrder(order._id)}
                  disabled={cancellingId === order._id}
                  className="w-full sm:w-auto

px-4

py-3 rounded-lg bg-red-500 text-white hover:bg-red-600"
                >
                  Cancel ❌
                </button>
              )}

              {order.status === "delivered" && (
                <button
                  onClick={() => requestReturn(order._id)}
                  disabled={returningId === order._id}
                  className="w-full sm:w-auto

px-4

py-3 rounded-lg bg-orange-500 text-white hover:bg-orange-600"
                >
                  Return 🔁
                </button>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;
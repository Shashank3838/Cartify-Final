import { useState, useEffect, useRef } from "react";
import axios from "axios";
function SellerDashboard() {

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);

const fileInputRef = useRef();
  const [category, setCategory] = useState("");


  const [mrp, setMrp] = useState("");

const [sku, setSku] = useState("");

const [productNumber, setProductNumber] = useState("");

const [serialNumber, setSerialNumber] = useState("");

const [variants, setVariants] = useState([
  {
    name: "",
    value: "",
  },
]);

  const [products, setProducts] = useState([]);
const [searchTerm, setSearchTerm] =
  useState("");
  const [sellerOrders, setSellerOrders] =
    useState([]);
    const [topProduct, setTopProduct] =
  useState(null);
useEffect(() => {

  const revenue = sellerOrders.reduce(
    (acc, order) =>
      acc + Number(order.totalPrice || 0),
    0
  );
const productMap = {};

sellerOrders.forEach((order) => {

  order.products?.forEach((item) => {

    if (!productMap[item.name]) {

      productMap[item.name] = {
        name: item.name,
        quantity: 0,
        revenue: 0,
      };
    }

    productMap[item.name].quantity +=
      item.quantity || 1;

    productMap[item.name].revenue +=
      (item.price || 0) *
      (item.quantity || 1);

  });

});

const topSelling =
  Object.values(productMap)
    .sort(
      (a, b) =>
        b.quantity - a.quantity
    )[0];

setTopProduct(topSelling || null);
  setStats(prev => ({
    ...prev,
    revenue,
  }));

}, [sellerOrders]);
  const [ordersLoading, setOrdersLoading] =
    useState(true);

  const [activeTab, setActiveTab] =
    useState("products");

  const [editingId, setEditingId] =
    useState(null);

 const [editData, setEditData] =
  useState({
    name: "",
    mrp: "",
    price: "",
    description: "",
    category: "",

    sku: "",
    productNumber: "",
    serialNumber: "",

    variants: [],

    image: null,
    removeImage: false,
  });

  const [stats, setStats] = useState({
    total: 0,
    approved: 0,
    pending: 0,
    revenue: 0,
  });
const [sellerInfo, setSellerInfo] = useState(null);
  // =====================================
  // 🔥 FETCH SELLER ORDERS
  // =====================================
  const fetchSellerOrders = async () => {

    try {

      setOrdersLoading(true);
console.log(
  "🔥 FETCHING SELLER ORDERS..."
);
const res = await fetch(
  `${import.meta.env.VITE_API_URL}/api/orders/seller-orders`,
  {
    headers: {
      Authorization:
        "Bearer " +
        localStorage.getItem("token"),
    },
  }
);
   const data = await res.json();

console.log(
  "🔥 SELLER ORDERS RESPONSE:",
  data
);
    setSellerOrders(
  Array.isArray(data)
    ? data
    : data.orders || []
);

    } catch (error) {

      console.error(
        "SELLER ORDERS ERROR:",
        error
      );

    } finally {

      setOrdersLoading(false);
    }
  };

  // =====================================
  // 🔥 FETCH PRODUCTS
  // =====================================
  const fetchMyProducts = async () => {

    const res = await fetch(
      `${import.meta.env.VITE_API_URL}/api/products/my-products`,
      {
        headers: {
          Authorization:
            "Bearer " +
            localStorage.getItem("token"),
        },
      }
    );

const data = await res.json();
console.log("MY PRODUCTS:", data);
if (data.length > 0) {
  setSellerInfo(data[0].seller);
}
const safeData = Array.isArray(data)
  ? data
  : [];

setProducts(safeData);

const approved = safeData.filter(
  (p) => p.status === "approved"
).length;

const pending = safeData.filter(
  (p) => p.status !== "approved"
).length;

setStats(prev => ({
  ...prev,
  total: safeData.length,
  approved,
  pending,
}));
    };

  useEffect(() => {

    fetchMyProducts();

    fetchSellerOrders();

  }, []);

  // =====================================
  // 🔥 AUTO FETCH IMAGE
  // =====================================
  // =====================================
// 🔥 AUTO FETCH IMAGE
// =====================================
const fetchImage = async () => {

  if (!name) {

    alert("Enter product name first");

    return;
  }

  try {

    const res = await fetch(
      `https://api.unsplash.com/search/photos?page=1&query=${name}&client_id=${import.meta.env.VITE_UNSPLASH_KEY}`
    );

    const data = await res.json();

    if (data.results.length > 0) {

      const imageUrl =
        data.results[0].urls.regular;

      setImage(imageUrl);

    } else {

      alert("No image found");
    }

  } catch (err) {

    console.error(err);

    alert("Image fetch failed");
  }
};


  // =====================================
  // 🔥 ADD PRODUCT
  // =====================================
  // =====================================
// 🔥 ADD PRODUCT
// =====================================
const handleAddProduct = async (e) => {

  e.preventDefault();

  try {

    const formData = new FormData();

   formData.append("name", name);
formData.append("mrp", mrp);
formData.append("price", price);
formData.append("description", description);
formData.append("category", category);
formData.append("sku", sku);
formData.append("productNumber", productNumber);
formData.append("serialNumber", serialNumber);

formData.append(
  "variants",
  JSON.stringify(
    variants.filter(
      (v) => v.name.trim() && v.value.trim()
    )
  )
);

if (image instanceof File) {

  formData.append("image", image);

} else if (typeof image === "string") {

  formData.append("imageUrl", image);

}

const res = await fetch(
  `${import.meta.env.VITE_API_URL}/api/products`,
  {
    method: "POST",

    headers: {
      Authorization:
        "Bearer " +
        localStorage.getItem("token"),
    },

    body: formData,
  }
);
      
    

  const data = await res.json();

console.log(
  "🔥 PRODUCT CREATED:",
  data
);

   setName("");
setMrp("");
setPrice("");
setDescription("");
setImage(null);
setCategory("");

setSku("");
setProductNumber("");
setSerialNumber("");

setVariants([
  {
    name: "",
    value: "",
  },
]);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    fetchMyProducts();

  }catch (error) {

  console.log(
    "❌ FULL ERROR:",
    error
  );

  console.log(
    "❌ RESPONSE:",
    error.response
  );

  console.log(
    "❌ RESPONSE DATA:",
    error.response?.data
  );

}
};

  // =====================================
  // 🔥 DELETE PRODUCT
  // =====================================
  const handleDelete = async (id) => {

   await fetch(
  `${import.meta.env.VITE_API_URL}/api/products/${id}`,
  {
    method: "DELETE",

    headers: {
      Authorization:
        "Bearer " +
        localStorage.getItem("token"),
    },
  }
);

fetchMyProducts();
  };

  // =====================================
  // 🔥 EDIT CLICK
  // =====================================
  const handleEditClick = (product) => {

    setEditingId(product._id);

   setEditData({
  name: product.name,
  mrp: product.mrp || "",
  price: product.price,

  description: product.description,

  category: product.category || "",

  sku: product.sku || "",

  productNumber:
    product.productNumber || "",

  serialNumber:
    product.serialNumber || "",

  variants:
    product.variants || [],

  image: null,

  removeImage: false,
});
  };

  // =====================================
  // 🔥 UPDATE PRODUCT
  // =====================================
  const handleUpdate = async (id) => {

  const formData = new FormData();

  formData.append("name", editData.name);
  formData.append("mrp", editData.mrp);
  formData.append("price", editData.price);
  formData.append("description", editData.description);
  formData.append("category", editData.category);

  formData.append("sku", editData.sku);
  formData.append("productNumber", editData.productNumber);
  formData.append("serialNumber", editData.serialNumber);

  formData.append(
    "variants",
    JSON.stringify(editData.variants)
  );

  if (editData.image) {
    formData.append("image", editData.image);
  }

  formData.append(
    "removeImage",
    editData.removeImage
  );

  await fetch(
    `${import.meta.env.VITE_API_URL}/api/products/${id}`,
    {
      method: "PUT",

      headers: {
        Authorization:
          "Bearer " +
          localStorage.getItem("token"),
      },

      body: formData,
    }
  );

  setEditingId(null);

  fetchMyProducts();
};

  return (

    <div
className="
min-h-screen

bg-[#f5f7fb]

px-4 md:px-6

pb-8

pt-32 md:pt-36
"
>

      <div className="max-w-7xl mx-auto">

        {/* HERO */}
        <div
          className="
          relative overflow-hidden

          rounded-[28px] md:rounded-[40px]

          bg-gradient-to-br
          from-black via-gray-900 to-blue-950
px-5 md:px-10

py-8 md:py-16 mb-12
        "
        >
<div
  className="
  absolute
  -top-24
  -right-24

  w-[450px]
  h-[450px]

  bg-blue-500/20

  rounded-full

  blur-3xl
"
/>

<div
  className="
  absolute
  bottom-0
  left-0

  w-[300px]
  h-[300px]

  bg-purple-500/10

  rounded-full

  blur-3xl
"
/>
          <div className="relative z-10">

            <p
              className="
              uppercase tracking-[2px] md:tracking-[6px]

              text-sm text-gray-400

              font-semibold mb-5
            "
            >
              Seller Control Center
            </p>

            <h1
              className="
             text-3xl md:text-7xl

              font-black text-white
            "
            >
              Seller Dashboard 👑
            </h1>

           <p
  className="
  text-gray-300

text-base md:text-lg

  mt-4 md:mt-6

max-w-3xl

leading-7 md:leading-8
"
>
  Welcome back! 🚀

  You currently have
  {" "}
  <span className="font-bold text-white">
    {stats.total}
  </span>
  {" "}products,
  {" "}
  <span className="font-bold text-white">
    {sellerOrders.length}
  </span>
  {" "}orders and
  {" "}
  <span className="font-bold text-green-400">
    ₹{stats.revenue}
  </span>
  {" "}in revenue.

  Keep growing your business with Cartify.
</p>
          </div>
        </div>

        {/* ANALYTICS */}
        <div
          className="
          grid grid-cols-1
          sm:grid-cols-2 lg:grid-cols-5

          gap-6 mb-12
        "
        >

          {[
            {
              title: "Total Products",
              value: stats.total,
              icon: "📦",
            },

            {
              title: "Approved",
              value: stats.approved,
              icon: "✅",
            },

            {
              title: "Pending",
              value: stats.pending,
              icon: "⏳",
            },

            {
  title: "Revenue",
  value: `₹${stats.revenue}`,
  icon: "💰",
},

            {
              title: "Orders",
              value: sellerOrders.length,
              icon: "🧾",
            },

          ].map((item, i) => (

            <div
              key={i}

             className="
bg-white rounded-[30px]
p-7 shadow-md

transition-all duration-500

hover:-translate-y-2
hover:shadow-2xl

cursor-pointer
"
            >

              <div
                className="
                flex items-center
                justify-between
              "
              >

                <div>

                  <p className="text-gray-500">
                    {item.title}
                  </p>

                  <h2
                    className="
                    text-3xl md:text-4xl font-black
                    mt-3
                  "
                  >
                    {item.value}
                  </h2>
                </div>

                <div
                  className="
                  w-14 h-14 md:w-16 md:h-16 rounded-2xl

                  bg-black text-white

                  flex items-center
                  justify-center

                  text-2xl md:text-3xl
                "
                >
                  {item.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

{/* RECENT ACTIVITY */}
<div
  className="
  bg-white rounded-[28px] md:rounded-[35px]
  p-5 md:p-8 mb-10
  shadow-md
"
>
 <div className="flex flex-col md:flex-row gap-5 md:gap-0 md:items-center justify-between mb-6">
    <div>
      <p
        className="
        uppercase tracking-[4px]
        text-xs text-gray-400
        font-bold
      "
      >
        Live Activity
      </p>

      <h2
        className="
        text-2xl md:text-3xl font-black mt-2
      "
      >
        Recent Orders ⚡
      </h2>
    </div>

    <div
      className="
      w-12 h-12 md:w-14 md:h-14 rounded-2xl
      bg-black text-white
      flex items-center justify-center
      text-xl md:text-2xl
    "
    >
      🔔
    </div>
  </div>

  {sellerOrders.length === 0 ? (

    <p className="text-gray-500">
      No recent activity yet.
    </p>

  ) : (

    <div className="space-y-4">

      {sellerOrders
        .slice(0, 5)
        .map((order) => (

          <div
            key={order._id}
            className="
            flex items-center
            justify-between

            border rounded-2xl

            p-4
          "
          >
            <div>
              <p className="font-bold">
                🛒 New Order Received
              </p>

              <p className="text-sm text-gray-500">
                {order.customer?.name}
              </p>
            </div>

            <div
              className="
              px-4 py-2
              rounded-full

              bg-green-100
              text-green-700

              font-bold
            "
            >
              ₹{order.totalPrice}
            </div>
          </div>
      ))}
    </div>
  )}
</div>

{/* TOP PRODUCT */}
<div
  className="
  bg-gradient-to-br
  from-yellow-50
  to-orange-50

  rounded-[28px] md:rounded-[35px]
 p-5 md:p-8
  mb-10

  border border-yellow-200
"
>
 <div className="flex flex-col md:flex-row gap-8 md:gap-0 md:items-center justify-between">

    <div>

      <p
        className="
        uppercase tracking-[4px]
        text-xs text-gray-400
        font-bold
      "
      >
        Best Performer
      </p>

      <h2
        className="
        text-2xl md:text-3xl font-black
        mt-2
      "
      >
        Top Selling Product 🏆
      </h2>

      <p
        className="
        text-gray-600 mt-3
      "
      >
       {topProduct
  ? topProduct.name
  : "No Products"}
      </p>

      <p
        className="
       text-3xl md:text-4xl font-black
        mt-4
      "
      >
       ₹
{topProduct
  ? topProduct.revenue
  : 0}
      </p>
      <p
  className="
  text-gray-500 mt-3
"
>
  Sold {topProduct?.quantity || 0}
  units
</p>
    </div>

    <div
      className="
      text-6xl md:text-7xl
    "
    >
      🏆
    </div>

  </div>
</div>

{/* QUICK INSIGHTS */}
<div
  className="
  bg-gradient-to-br
  from-indigo-50
  to-blue-50

 rounded-[28px] md:rounded-[35px]
 p-5 md:p-8
  mb-10

  border border-indigo-100
"
>

  <p
    className="
    uppercase tracking-[4px]
    text-xs text-gray-400
    font-bold
  "
  >
    Insights
  </p>

  <h2
    className="
   text-2xl md:text-3xl font-black mt-2
    mb-6
  "
  >
    Business Insights 🧠
  </h2>

  <div className="space-y-4">

    <div className="bg-white rounded-2xl p-4">
      📦 Total Products:
      <span className="font-black ml-2">
        {stats.total}
      </span>
    </div>

    <div className="bg-white rounded-2xl p-4">
      🧾 Total Orders:
      <span className="font-black ml-2">
        {sellerOrders.length}
      </span>
    </div>

    <div className="bg-white rounded-2xl p-4">
      💰 Revenue Generated:
      <span className="font-black ml-2">
        ₹{stats.revenue}
      </span>
    </div>

    <div className="bg-white rounded-2xl p-4">
      ✅ Approved Products:
      <span className="font-black ml-2">
        {stats.approved}
      </span>
    </div>

  </div>

</div>

{/* SELLER PROFILE */}
<div
  className="
  bg-white
  rounded-[28px] md:rounded-[35px]
  p-5 md:p-8
  mb-10
  shadow-md
"
>

<div className="flex flex-col md:flex-row items-center md:items-start gap-6 text-center md:text-left">

    <div
      className="
      w-20 h-20 md:w-24 md:h-24
      rounded-full

      bg-gradient-to-br
      from-black
      to-gray-700

      text-white

      flex items-center
      justify-center

     text-3xl md:text-4xl
      font-black
    "
    >
      👤
    </div>

    <div>

      <p
        className="
        uppercase tracking-[4px]
        text-xs text-gray-400
        font-bold
      "
      >
        Seller Profile
      </p>

      <h2
        className="
        text-2xl md:text-3xl font-black
        mt-2
      "
      >
       {sellerInfo?.name || "Active Seller"} 🟢
      </h2>

      <p className="text-gray-500 mt-2">
{sellerInfo?.email}
</p>
    </div>

  </div>

  <div
    className="
    grid grid-cols-2 md:grid-cols-4
    gap-4
    mt-8
  "
  >

    <div className="bg-gray-50 rounded-2xl p-4">
      <p className="text-gray-500">
        Products
      </p>

      <h3 className="text-2xl font-black">
        {stats.total}
      </h3>
    </div>

    <div className="bg-gray-50 rounded-2xl p-4">
      <p className="text-gray-500">
        Orders
      </p>

      <h3 className="text-2xl font-black">
        {sellerOrders.length}
      </h3>
    </div>

    <div className="bg-gray-50 rounded-2xl p-4">
      <p className="text-gray-500">
        Revenue
      </p>

      <h3 className="text-2xl font-black">
        ₹{stats.revenue}
      </h3>
    </div>

    <div className="bg-gray-50 rounded-2xl p-4">
      <p className="text-gray-500">
        Status
      </p>

      <h3 className="text-2xl font-black text-green-600">
        Active
      </h3>
    </div>

  </div>

</div>

       {/* MAIN GRID */}
<div
  className="
  grid grid-cols-1
  lg:grid-cols-3

  gap-6 md:gap-10 items-start

  lg:h-[calc(100vh-120px)]
"
>

          {/* LEFT SIDE */}
          <div
            className="
            lg:sticky lg:top-28
            self-start
          "
          >

            <form
              onSubmit={handleAddProduct}

              className="
              bg-white rounded-[28px] md:rounded-[35px]

               p-5 md:p-8 shadow-md

              max-h-[85vh]
              overflow-y-auto
            "
            >

              <h2
                className="
                text-2xl md:text-3xl font-black
                mb-8
              "
              >
                Add Product ✨
              </h2>

              <div className="space-y-5">

                <input
                  type="text"

                  placeholder="Product Name"

                  className="
                  w-full px-5 py-4

                  rounded-2xl border
                "

                  value={name}

                  onChange={(e) =>
                    setName(e.target.value)
                  }
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

  <input
    type="number"
    placeholder="MRP"

    className="
    w-full px-5 py-4
    rounded-2xl border
    "

    value={mrp}

    onChange={(e) =>
      setMrp(e.target.value)
    }
  />

  <input
    type="number"
    placeholder="Selling Price"

    className="
    w-full px-5 py-4
    rounded-2xl border
    "

    value={price}

    onChange={(e) =>
      setPrice(e.target.value)
    }
  />

</div>


                <input
  type="text"

  placeholder="SKU"

  className="
  w-full px-5 py-4

  rounded-2xl border
"

  value={sku}

  onChange={(e) =>
    setSku(e.target.value)
  }
/>

                <textarea
                  rows={5}

                  placeholder="Description"

                  className="
                  w-full px-5 py-4

                  rounded-2xl border
                "

                  value={description}

                  onChange={(e) =>
                    setDescription(
                      e.target.value
                    )
                  }
                />

               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

  <input
    type="text"

    placeholder="Product Number"

    className="
    w-full px-5 py-4
    rounded-2xl border
    "

    value={productNumber}

    onChange={(e) =>
      setProductNumber(e.target.value)
    }
  />

  <input
    type="text"

    placeholder="Serial Number"

    className="
    w-full px-5 py-4
    rounded-2xl border
    "

    value={serialNumber}

    onChange={(e) =>
      setSerialNumber(e.target.value)
    }
  />

</div>

               <input
  type="text"

  placeholder="Category"

  className="
  w-full px-5 py-4

  rounded-2xl border
  "

  value={category}

  onChange={(e) =>
    setCategory(e.target.value)
  }
/>

<button
  type="button"

  onClick={fetchImage}

  className="
  w-full py-4

  rounded-2xl

  bg-blue-600 text-white

  font-semibold
"
>
  Auto Fetch Image ✨
</button>



                <div
  className="
  border-2 border-dashed
  border-gray-300

  rounded-[25px]

  p-5 md:p-8 text-center

  bg-gray-50
"
>

  <input
    type="file"

    accept="image/*"

    ref={fileInputRef}

    onChange={(e) =>
      setImage(e.target.files[0])
    }

    className="hidden"

    id="productImageUpload"
  />

  <label
    htmlFor="productImageUpload"

    className="
    cursor-pointer
    block
  "
  >

    <div className="text-5xl mb-4">
      📸
    </div>

    <h3
      className="
      text-xl font-black
    "
    >
      Upload Product Image
    </h3>

    <p
      className="
      text-gray-500 mt-2
    "
    >
      Drag & drop coming next 😎
    </p>

    <div
      className="
      mt-5 inline-block

      px-6 py-3

      rounded-2xl

      bg-black text-white
    "
    >
      Choose File
    </div>

  </label>

</div>
{/* VARIANTS */}
<div className="space-y-4">

  <h3 className="text-xl font-black">
    Product Variants
  </h3>

  {variants.map((variant, index) => (

    <div
      key={index}
      className="grid grid-cols-1 md:grid-cols-2 gap-4"
    >

      <input
        type="text"
        placeholder="Variant Name"

        className="
        w-full px-5 py-4
        rounded-2xl border
        "

        value={variant.name}

        onChange={(e) => {

          const updated = [...variants];

          updated[index].name =
            e.target.value;

          setVariants(updated);

        }}
      />

      <input
        type="text"
        placeholder="Variant Value"

        className="
        w-full px-5 py-4
        rounded-2xl border
        "

        value={variant.value}

        onChange={(e) => {

          const updated = [...variants];

          updated[index].value =
            e.target.value;

          setVariants(updated);

        }}
      />

    </div>

  ))}

  <button
    type="button"

    onClick={() =>
      setVariants([
        ...variants,
        {
          name: "",
          value: "",
        },
      ])
    }

    className="
    px-6 py-3

    rounded-xl

    bg-gray-200

    font-semibold
    "
  >
    + Add Variant
  </button>

</div>
                {image && (

                  <img
  src={
  image instanceof File
    ? URL.createObjectURL(image)
    : image
}
                

                    alt="preview"

                    className="
                    w-full h-56 md:h-72

                    object-cover
                    rounded-[25px]
                  "
                  />
                )}

                <button
                  className="
                  w-full py-5

                  rounded-2xl

                  bg-black text-white

                  font-black
                "
                >
                  Add Product 🚀
                </button>
              </div>
            </form>
          </div>

         {/* RIGHT SIDE */}
<div
  className="
  lg:col-span-2

  lg:h-full
  lg:overflow-y-auto

  pr-2
"
>

            {/* TABS */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">

              <button
                onClick={() =>
                  setActiveTab("products")
                }

                className={`
                  w-full sm:w-auto px-6 md:px-8 py-4 rounded-2xl
                  font-bold transition-all duration-300

                  ${
                    activeTab === "products"

                      ? `
                        bg-black text-white
                        shadow-xl
                      `

                      : `
                        bg-white text-black
                      `
                  }
                `}
              >
                Products 📦 ({products.length})
              </button>

              <button
                onClick={() =>
                  setActiveTab("orders")
                }

                className={`
                  w-full sm:w-auto
px-6 md:px-8 py-4 rounded-2xl
                  font-bold transition-all duration-300

                  ${
                    activeTab === "orders"

                      ? `
                        bg-black text-white
                        shadow-xl
                      `

                      : `
                        bg-white text-black
                      `
                  }
                `}
              >
                Orders 🧾 ({sellerOrders.length})
              </button>
            </div>

            {/* PRODUCTS TAB */}
            {activeTab === "products" && (
              <>
              <div className="mb-8">

  <input
    type="text"
    placeholder="🔍 Search products..."
    value={searchTerm}
    onChange={(e) =>
      setSearchTerm(e.target.value)
    }
    className="
    w-full
    px-6
    py-5
    rounded-[25px]
    bg-white
    shadow-md
    text-lg
    outline-none
    focus:ring-2
    focus:ring-blue-500
  "
  />

</div>
              <div className="space-y-8">

                {products
  .filter((p) =>
    p.name
      ?.toLowerCase()
      .includes(searchTerm.toLowerCase())
  )
  .map((p) => (

                  <div
                    key={p._id}

                    className="
bg-white rounded-[28px] md:rounded-[35px]

overflow-hidden

shadow-md

hover:shadow-2xl
hover:-translate-y-1

transition-all duration-300
"
                  >

                    {editingId === p._id ? (

                      <div className="p-5 md:p-8 space-y-5">

                        <input
                          value={editData.name}

                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              name:
                                e.target.value,
                            })
                          }

                          className="
                          w-full px-5 py-4

                          rounded-2xl border
                        "
                        />

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

  <input
    type="number"

    placeholder="MRP"

    value={editData.mrp}

    onChange={(e) =>
      setEditData({
        ...editData,
        mrp: e.target.value,
      })
    }

    className="
    w-full px-5 py-4

    rounded-2xl border
    "
  />

  <input
    type="number"

    placeholder="Selling Price"

    value={editData.price}

    onChange={(e) =>
      setEditData({
        ...editData,
        price: e.target.value,
      })
    }

    className="
    w-full px-5 py-4

    rounded-2xl border
    "
  />

</div>

                        <textarea
                          rows={5}

                          value={
                            editData.description
                          }

                          onChange={(e) =>
                            setEditData({
                              ...editData,

                              description:
                                e.target.value,
                            })
                          }

                          className="
                          w-full px-5 py-4

                          rounded-2xl border
                        "
                        />
<input
  type="text"

  placeholder="SKU"

  value={editData.sku}

  onChange={(e) =>
    setEditData({
      ...editData,
      sku: e.target.value,
    })
  }

  className="
  w-full px-5 py-4

  rounded-2xl border
  "
/>

<div className="grid grid-cols-1 md:grid-cols-2 gap-4">

  <input
    type="text"

    placeholder="Product Number"

    value={editData.productNumber}

    onChange={(e) =>
      setEditData({
        ...editData,
        productNumber: e.target.value,
      })
    }

    className="
    w-full px-5 py-4

    rounded-2xl border
    "
  />

  <input
    type="text"

    placeholder="Serial Number"

    value={editData.serialNumber}

    onChange={(e) =>
      setEditData({
        ...editData,
        serialNumber: e.target.value,
      })
    }

    className="
    w-full px-5 py-4

    rounded-2xl border
    "
  />
<input
  type="text"

  placeholder="Category"

  value={editData.category}

  onChange={(e) =>
    setEditData({
      ...editData,
      category: e.target.value,
    })
  }

  className="
  w-full px-5 py-4

  rounded-2xl border
  "
/>
<input
  type="file"
  accept="image/*"
  onChange={(e) =>
    setEditData({
      ...editData,
      image: e.target.files[0],
    })
  }
  className="
  w-full px-5 py-4
  rounded-2xl border
  "
/>


<label className="flex items-center gap-3">

  <input
    type="checkbox"

    checked={editData.removeImage}

    onChange={(e) =>
      setEditData({
        ...editData,
        removeImage: e.target.checked,
      })
    }
  />

  Remove Current Image

</label>
{/* EDIT VARIANTS */}

<div className="space-y-4 mt-6">

  <h3 className="text-xl font-black">
    Product Variants
  </h3>

  {editData.variants.map((variant, index) => (

    <div
      key={index}
     className="grid grid-cols-1 md:grid-cols-2 gap-4"
    >

      <input
        type="text"
        placeholder="Variant Name"

        value={variant.name}

        onChange={(e) => {

          const updated = [...editData.variants];

          updated[index].name = e.target.value;

          setEditData({
            ...editData,
            variants: updated,
          });

        }}

        className="
        w-full px-5 py-4
        rounded-2xl border
        "
      />

      <input
        type="text"
        placeholder="Variant Value"

        value={variant.value}

        onChange={(e) => {

          const updated = [...editData.variants];

          updated[index].value = e.target.value;

          setEditData({
            ...editData,
            variants: updated,
          });

        }}

        className="
        w-full px-5 py-4
        rounded-2xl border
        "
      />

    </div>

  ))}

  <button
    type="button"

    onClick={() =>
      setEditData({
        ...editData,

        variants: [
          ...editData.variants,
          {
            name: "",
            value: "",
          },
        ],
      })
    }

    className="
    px-6 py-3
    rounded-xl
    bg-gray-200
    font-semibold
    "
  >
    + Add Variant
  </button>

</div>
</div>
                      <div className="flex flex-col sm:flex-row gap-4">

                          <button
                            onClick={() =>
                              handleUpdate(
                                p._id
                              )
                            }

                            className="
                            flex-1 py-4

                            rounded-2xl

                            bg-green-500
                            text-white

                            font-bold
                          "
                          >
                            Save Changes ✅
                          </button>

                          <button
                            onClick={() =>
                              setEditingId(null)
                            }

                            className="
                            flex-1 py-4

                            rounded-2xl

                            bg-gray-200
                          "
                          >
                            Cancel
                          </button>
                        </div>
                      </div>

                    ) : (

                      <div
                        className="
                        flex flex-col
                        md:flex-row

                        gap-6 p-5 md:p-7
                      "
                      >

                        <div
                          className="
                        w-full md:w-56
                        h-56 md:h-56

                          rounded-[30px]
                          overflow-hidden
                        "
                        >

                          {p.image && (

                            <img
                              src={p.image}

                              alt={p.name}

                              className="
                              w-full h-full
                              object-cover
                            "
                            />
                          )}
                        </div>

                        <div
                          className="
                          flex flex-col
                          flex-grow
                          justify-between
                        "
                        >

                          <div>

                            <div
                              className="
                              flex gap-2
                              mb-4 flex-wrap
                            "
                            >

                              {p.category && (

                                <span
                                  className="
                                  text-xs

                                  px-3 py-1
                                  rounded-full

                                  bg-gray-200
                                "
                                >
                                  {p.category}
                                </span>
                              )}

                           

                             
                             
{p.status === "approved" ? (

  <span
    className="
    text-xs

    px-3 py-1
    rounded-full

    bg-green-100
    text-green-700
    "
  >
    Approved ✅
  </span>
                              ) : (

                                <span
                                  className="
                                  text-xs

                                  px-3 py-1
                                  rounded-full

                                  bg-yellow-100
                                  text-yellow-700
                                "
                                >
                                  Pending ⏳
                                </span>
                              )}
                            </div>

                            <h3
                              className="
                              text-2xl md:text-3xl font-black
                            "
                            >
                              {p.name}
                            </h3>

                            <p
                              className="
                              text-gray-500

                              mt-4 leading-8
                            "
                            >
                              {p.description}
                            </p>

                            <p
                              className="
                              text-3xl md:text-4xl font-black
                              mt-6
                            "
                            >
                              ₹{p.price}
                            </p>
                          </div>

                          <div
                            className="
                           flex flex-col sm:flex-row gap-4 mt-8
                          "
                          >

                            <button
                              onClick={() =>
                                handleEditClick(p)
                              }

                              className="
                            w-full sm:w-auto px-6 py-3

                              rounded-2xl

                              bg-blue-500
                              text-white
                            "
                            >
                              Edit ✏️
                            </button>

                            <button
                              onClick={() =>
                                handleDelete(
                                  p._id
                                )
                              }

                              className="
w-full sm:w-auto
px-6 py-3
rounded-2xl
bg-red-500
text-white
"
                            >
                              Delete 🗑️
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </>
            )}

            {/* ORDERS TAB */}
            {activeTab === "orders" && (

              <div
                className="
                bg-white rounded-[28px] md:rounded-[35px]

                shadow-md overflow-hidden
              "
              >

                <div
                  className="
                  p-5 md:p-8 border-b

                  flex items-center
                  justify-between
                "
                >

                  <div>

                    <p
                      className="
                      uppercase tracking-[4px]

                      text-xs text-gray-400

                      font-bold
                    "
                    >
                      Seller Orders
                    </p>

                    <h2
                      className="
                      text-3xl md:text-4xl font-black
                      mt-3
                    "
                    >
                      Orders Received 🧾
                    </h2>
                  </div>

                  <div
                    className="
                    w-14 h-14 md:w-16 md:h-16 rounded-3xl

                    bg-black text-white

                    flex items-center
                    justify-center

              text-2xl md:text-3xl
                  "
                  >
                    📦
                  </div>
                </div>

                {ordersLoading ? (

                  <div className="p-10 text-center">
                    Loading orders...
                  </div>

                ) : sellerOrders.length === 0 ? (

                  <div className="p-10 text-center">

                    <h3
                      className="
                      text-2xl font-black
                    "
                    >
                      No Orders Yet 😭
                    </h3>

                    <p
                      className="
                      text-gray-500 mt-3
                    "
                    >
                      Once users buy your products,
                      orders will appear here.
                    </p>
                  </div>

                ) : (

                  <div className="divide-y">

                    {sellerOrders.map(
                      (order) => (

                        <div
                          key={order._id}

                          className="
p-5 md:p-8

hover:bg-gray-50

transition-all
duration-300
"
                        >

                          <div
                            className="
                            flex flex-col
                            md:flex-row

                            md:items-center
                            md:justify-between

                            gap-5
                          "
                          >

                            <div>

                              <h3
                                className="
                                text-2xl font-black
                              "
                              >
                                {
                                  order.customer
                                    ?.name
                                }
                              </h3>

                              <p className="text-gray-500">
                                {
                                  order.customer
                                    ?.email
                                }
                              </p>
                            </div>

                            <div
                              className="
                              flex gap-3
                              flex-wrap
                            "
                            >

                              <span
                                className="
                                px-4 py-2
                                rounded-full

                                bg-black text-white

                                text-sm font-semibold
                              "
                              >
                                ₹{
                                  order.totalPrice
                                }
                              </span>

                              <span
                                className="
                                px-4 py-2
                                rounded-full

                                bg-green-100
                                text-green-700

                                text-sm font-semibold
                              "
                              >
                                {
                                  order.paymentStatus
                                }
                              </span>

                             <span
  className={`
  px-4 py-2
  rounded-full

  text-sm
  font-semibold

  ${
    order.status === "delivered"
      ? "bg-green-100 text-green-700"

      : order.status === "shipped"
      ? "bg-blue-100 text-blue-700"

      : order.status === "pending"
      ? "bg-yellow-100 text-yellow-700"

      : order.status === "cancelled"
      ? "bg-red-100 text-red-700"

      : "bg-gray-100 text-gray-700"
  }
`}
>
  {order.status === "delivered" && "🟢 "}
  {order.status === "shipped" && "🔵 "}
  {order.status === "pending" && "🟡 "}
  {order.status === "cancelled" && "🔴 "}

  {order.status}
</span>
                            </div>
                          </div>

                          <div
                            className="
                            grid md:grid-cols-2

                            gap-5 mt-8
                          "
                          >

                            {order.products.map(
                              (
                                item,
                                i
                              ) => (

                                <div
                                  key={i}

                                 className="
border
rounded-[25px]
p-5
flex
flex-col sm:flex-row
gap-5
"
                                >

                                  <img
                                    src={
                                      item.image ||
                                      "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
                                    }

                                    alt={
                                      item.name
                                    }

                                    className="
                                    w-24 h-24

                                    rounded-2xl
                                    object-cover
                                  "
                                  />

                                  <div>

                                    <h4
                                      className="
                                      font-black
                                      text-lg
                                    "
                                    >
                                      {
                                        item.name
                                      }
                                    </h4>

                                    <p
                                      className="
                                      text-gray-500
                                      text-sm mt-2
                                    "
                                    >
                                      {
                                        item.category
                                      }
                                    </p>

                                    <p
                                      className="
                                      font-bold mt-3
                                    "
                                    >
                                      ₹{
                                        item.price
                                      }
                                    </p>

                                    <p
                                      className="
                                      text-sm
                                      text-gray-500
                                      mt-1
                                    "
                                    >
                                      Qty:
                                      {" "}
                                      {
                                        item.quantity
                                      }
                                    </p>
                                  </div>
                                </div>
                              )
                            )}
                          </div>
                        </div>
                      )
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SellerDashboard;
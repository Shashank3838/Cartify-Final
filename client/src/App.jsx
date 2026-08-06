import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import {
  useState,
  useEffect,
  useContext,
} from "react";

import { Toaster } from "react-hot-toast";

import Navbar from "./components/Navbar";
import { CartContext } from "./context/CartContext";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";

import SellerDashboard from "./pages/SellerDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Inventory from "./pages/Inventory";
import AdminAddProduct from "./pages/AdminAddProduct";
import MyOrders from "./pages/Orders";
import Accounts from "./pages/Accounts";
import ProductDetail from "./pages/ProductDetail";

import Wishlist from "./pages/Wishlist";
import onesiteLogo from "./assets/onesite-logo.jpeg";
import onesiteIcon from "./assets/onesite-icon.jpeg";
// 🔥 NEW CATEGORY PAGE
import CategoryPage from "./pages/CategoryPage";

function App() {
const { addToCart } =
  useContext(CartContext);



  // 🔥 AI ASSISTANT
  const [showAI, setShowAI] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "ai",
      text:
        "Hey 👋 I’m Cartify AI. Ask me for product recommendations ✨",
    },
  ]);

  const [input, setInput] = useState("");
const [products, setProducts] = useState([]);
const [thinking, setThinking] =
  useState(false);
  const [lastCategory,
  setLastCategory] =
  useState("");

  const [listening,
  setListening] =
  useState(false);
  const [cursorGlow, setCursorGlow] =
  useState({
    x: 0,
    y: 0,
  });
useEffect(() => {

  fetch(`${import.meta.env.VITE_API_URL}/api/products`)
    .then((res) => res.json())
    .then((data) => {

      setProducts(data);

    })
    .catch((err) =>
      console.log(err)
    );

}, []);

const startListening = () => {

  const SpeechRecognition =

    window.SpeechRecognition ||

    window.webkitSpeechRecognition;

  if (!SpeechRecognition) {

    alert(
      "Speech Recognition not supported 😭"
    );

    return;
  }

  const recognition =
    new SpeechRecognition();

  recognition.lang = "en-US";

  recognition.start();

  setListening(true);

  recognition.onresult = (event) => {

    const transcript =
      event.results[0][0].transcript;

    setInput(transcript);

    setListening(false);

    setTimeout(() => {

      handleAI();

    }, 500);
  };

  recognition.onerror = () => {

    setListening(false);
  };

  recognition.onend = () => {

    setListening(false);
  };
};

  const handleAI = () => {

  if (!input.trim()) return;

  const userMessage = {
    role: "user",
    text: input,
  };

  const lower =
    input.toLowerCase();

  let filtered = [...products];
let detectedCategory = "";

const priceMatch =
  lower.match(/\d+/);

const budget =
  priceMatch
    ? Number(priceMatch[0])
    : null;

  // CATEGORY DETECTION
  if (
    lower.includes("shoe") ||
    lower.includes("sneaker")
  ) {
    filtered = filtered.filter((p) =>
      p.category
        ?.toLowerCase()
        .includes("sneaker")
    );
    detectedCategory =
  "sneaker";
  }

  else if (
    lower.includes("beauty")
  ) {
    filtered = filtered.filter((p) =>
      p.category
        ?.toLowerCase()
        .includes("beauty")
    );
    detectedCategory =
  "beauty";
  }

  else if (
    lower.includes("electronics") ||
    lower.includes("gadget") ||
    lower.includes("phone")
  ) {
    filtered = filtered.filter((p) =>
      p.category
        ?.toLowerCase()
        .includes("electronics")
    );
    detectedCategory =
  "electronics";
  }

  else if (
    lower.includes("fashion")
  ) {
    filtered = filtered.filter((p) =>
      p.category
        ?.toLowerCase()
        .includes("fashion")
    );
    detectedCategory =
  "fashion";
  }

  else if (
    lower.includes("sports")
  ) {
    filtered = filtered.filter((p) =>
      p.category
        ?.toLowerCase()
        .includes("sports")
    );
    detectedCategory =
  "sports";
  }
if (
  !detectedCategory &&
  lastCategory
) {

  filtered = filtered.filter((p) =>
    p.category
      ?.toLowerCase()
      .includes(lastCategory)
  );
}
  // BUDGET FILTER
  if (budget) {

  filtered = filtered.filter(
    (p) => p.price <= budget
  );
}

else if (
  lower.includes("cheap") ||
  lower.includes("budget")
) {

  filtered = filtered.filter(
    (p) => p.price < 2000
  );
}

  // PREMIUM FILTER
  if (
    lower.includes("premium") ||
    lower.includes("luxury") ||
    lower.includes("best")
  ) {

    filtered = filtered.filter(
      (p) => p.price > 3000
    );
  }

  // LIMIT PRODUCTS
  const topProducts =
    filtered.slice(0, 3);

  let aiReply = "";

  if (topProducts.length > 0) {

    aiReply =
      `🔥 I found ${topProducts.length} premium recommendations:\n\n` +

      topProducts.map((p, index) => (

        `${index + 1}. ${p.name} — ₹${p.price}`

      )).join("\n");

  } else {

    aiReply =
      "😭 No matching products found right now. Try searching for sneakers, electronics, beauty, sports or premium products.";
  }

if (detectedCategory) {

  setLastCategory(
    detectedCategory
  );
}

const aiMessage = {
  role: "ai",
  text: aiReply,
  products: topProducts,
};

setThinking(true);

setTimeout(() => {

  setMessages((prev) => [
    ...prev,
    userMessage,
    aiMessage,
  ]);

  setThinking(false);

}, 1200);

setInput("");

return;



 
};

  return (

    <Router>

      {/* 🔥 PREMIUM TOASTER */}
      <Toaster
        position="top-right"
        reverseOrder={false}

        toastOptions={{

          duration: 2500,

          style: {

            background: "#0f172a",
            color: "#fff",

            borderRadius: "18px",

            padding: "16px 20px",

            border:
              "1px solid rgba(255,255,255,0.08)",

            boxShadow:
              "0 10px 40px rgba(0,0,0,0.25)",

            fontWeight: "600",
          },

          success: {
            iconTheme: {
              primary: "#22c55e",
              secondary: "#fff",
            },
          },

          error: {
            iconTheme: {
              primary: "#ef4444",
              secondary: "#fff",
            },
          },
        }}
      />

      <div

  onMouseMove={(e) => {

    setCursorGlow({
      x: e.clientX,
      y: e.clientY,
    });
  }}

  className="
  min-h-screen
  bg-[#f5f7fb]
  flex flex-col
  relative overflow-hidden
"
>
  {/* CURSOR GLOW */}
<div
  className="
  fixed pointer-events-none
  z-[999]

  w-[300px]
  h-[300px]

  rounded-xl md:rounded-full

  bg-blue-400/20

  blur-[120px]

  transition-transform duration-100
  "
  style={{
    left: cursorGlow.x - 150,
    top: cursorGlow.y - 150,
  }}
/>

        <Navbar />

        {/* MAIN CONTENT */}
        <div className="flex-1">

          <Routes>

            {/* HOME */}
            <Route
              path="/"
              element={<Home />}
            />

            {/* 🔥 CATEGORY PAGE */}
            <Route
              path="/category/:categoryName"
              element={<CategoryPage />}
            />

            {/* CART */}
            <Route
              path="/cart"
              element={<Cart />}
            />

            {/* PRODUCT DETAIL */}
            <Route
              path="/product/:id"
              element={<ProductDetail />}
            />

            {/* WISHLIST */}
            <Route
              path="/wishlist"
              element={<Wishlist />}
            />

           {/* AUTH */}

<Route
  path="/login"
  element={<Login />}
/>

<Route
  path="/admin/login"
  element={<Login />}
/>

<Route
  path="/seller/login"
  element={<Login />}
/>

<Route
  path="/register"
  element={<Register />}
/>

{/* SELLER */}

<Route
  path="/seller"
  element={<SellerDashboard />}
/>

<Route
  path="/seller/dashboard"
  element={<SellerDashboard />}
/>

{/* ADMIN */}

<Route
  path="/admin"
  element={<AdminDashboard />}
/>

<Route
  path="/admin/dashboard"
  element={<AdminDashboard />}
/>
<Route
  path="/inventory"
  element={<Inventory />}
/>
<Route
  path="/admin/add-product"
  element={<AdminAddProduct />}
/>
<Route
  path="/accounts"
  element={<Accounts />}
/>
            {/* ORDERS */}
            <Route
              path="/my-orders"
              element={<MyOrders />}
            />

          </Routes>
        </div>

        {/* 🔥 PREMIUM FOOTER */}
        <footer
          className="
          mt-20
          bg-black/95
          backdrop-blur-2xl
          text-white
          border-t border-white/10
        "
        >

          {/* TOP */}
          <div
          className="
max-w-7xl mx-auto
px-5 md:px-10
py-12 md:py-20
grid md:grid-cols-4 gap-16
"
          >

            {/* BRAND */}
            <div>

              <h1
               className="

font-black
mb-5

bg-gradient-to-r
from-white
via-gray-300
to-gray-500

bg-clip-text
text-transparent
"
              >
               <div className="flex items-center gap-4">

  <img
    src={onesiteIcon}
    alt="OneSite"
    className="w-14 h-14 rounded-xl object-contain"
  />

  <img
    src={onesiteLogo}
    alt="OneSite"
    className="h-14 w-auto object-contain"
  />

</div>
              </h1>

              <p
                className="
                text-gray-400 leading-7
              "
              >
        OneSite is your all-in-one premium marketplace connecting trusted sellers with quality products, 
        secure shopping, and a seamless ecommerce experience.
              </p>

              <div
                className="
                flex gap-4 mt-6 text-2xl
              "
              >

                {["📸", "🐦", "💼", "▶️"].map(
                  (icon, i) => (

                    <span
                      key={i}

                      className="
                      cursor-pointer
                      hover:scale-110
                      hover:-translate-y-1
                      transition-all duration-300
                    "
                    >
                      {icon}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* SHOP */}
            <div>

              <h2
                className="
                text-xl font-bold mb-5
              "
              >
                Shop
              </h2>

              <ul
                className="
                space-y-3 text-gray-400
              "
              >

                {[
                  "Trending Products",
                  "New Arrivals",
                  "Featured Picks",
                  "Best Sellers",
                ].map((item, i) => (

                  <li
                    key={i}

                    className="
                    hover:text-white
                    hover:translate-x-1
                    cursor-pointer
                    transition-all duration-300
                  "
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* COMPANY */}
            <div>

              <h2
                className="
                text-xl font-bold mb-5
              "
              >
                Company
              </h2>

              <ul
                className="
                space-y-3 text-gray-400
              "
              >

                {[
                  "About Us",
                  "Careers",
                  "Privacy Policy",
                  "Terms & Conditions",
                ].map((item, i) => (

                  <li
                    key={i}

                    className="
                    hover:text-white
                    hover:translate-x-1
                    cursor-pointer
                    transition-all duration-300
                  "
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* NEWSLETTER */}
            <div>
<div
  className="
  bg-gradient-to-r
  from-indigo-500/10
  to-blue-500/10
  border border-white/10
  rounded-[24px] md:rounded-2xl
  p-4
  mb-5
"
>
  <p className="text-xs md:text-sm text-gray-300">
    🚀 Join 10,000+ shoppers receiving
    exclusive product drops.
  </p>
</div>
              <h2
                className="
                text-xl font-bold mb-5
              "
              >
    
                Stay Updated ✨
              </h2>

              <p
                className="
                text-gray-400 mb-5
              "
              >
                Get latest product drops and premium
                deals directly in your inbox.
              </p>

              <div className="flex flex-col gap-3">

                <input
                  type="email"

                  placeholder="Enter your email"

                  className="
                  px-4 py-3 rounded-xl

                  bg-[#111827]

                  border border-gray-700

                  outline-none

                  focus:border-white

                  transition-all duration-300
                "
                />

                <button
                  className="
                 bg-gradient-to-r
from-blue-600
to-indigo-600
text-white

                  py-3 rounded-xl
                  font-semibold

                  hover:scale-[1.02]
                  hover:shadow-[0_15px_40px_rgba(255,255,255,0.15)]

                  transition-all duration-300
                "
                >
                  Subscribe 🚀
                </button>
              </div>
            </div>
          </div>
<div
  className="
  border-t border-white/10

  py-8

  max-w-7xl mx-auto

  grid grid-cols-2 md:grid-cols-4

  gap-6

  text-center
"
>

  <div>
    <p className="text-2xl">🚚</p>
    <p className="text-sm text-gray-400">
      Fast Delivery
    </p>
  </div>

  <div>
    <p className="text-2xl">🔒</p>
    <p className="text-sm text-gray-400">
      Secure Payments
    </p>
  </div>

  <div>
    <p className="text-2xl">↩️</p>
    <p className="text-sm text-gray-400">
      Easy Returns
    </p>
  </div>

  <div>
    <p className="text-2xl">⭐</p>
    <p className="text-sm text-gray-400">
      Premium Experience
    </p>
  </div>

</div>
          {/* BOTTOM */}
          <div
            className="
            border-t border-gray-800
            py-6 px-6
          "
          >

            <div
              className="
              max-w-7xl mx-auto

              flex flex-col md:flex-row

              justify-between items-center

              gap-4

              text-gray-500 text-sm
            "
            >

              <p>
               © 2026 OneSite. All rights reserved.
              </p>

              <div className="flex gap-6">

                {[
                  "Privacy",
                  "Terms",
                  "Support",
                ].map((item, i) => (

                  <span
                    key={i}

                    className="
                    hover:text-white
                    cursor-pointer
                    transition-all duration-300
                  "
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </footer>

        {/* 🔥 AI ORB BUTTON */}
        <button
          onClick={() =>
            setShowAI(!showAI)
          }

          className="
         fixed bottom-4 right-4 md:bottom-6 md:right-6

          w-16 h-16 md:w-20 md:h-20 rounded-full

          bg-gradient-to-br
          from-black to-gray-800

          text-white text-2xl md:text-3xl

          shadow-[0_0_50px_rgba(0,0,0,0.5)]

          hover:scale-110
          hover:rotate-6

          transition-all duration-500

          z-50

          animate-pulse
        "
        >

          <div
            className="
            absolute inset-0 rounded-full

            border border-white/20

            animate-spin
          "
            style={{
              animationDuration: "6s",
            }}
          />

          <span className="relative z-10">
            ✨
          </span>
        </button>

        {/* 🔥 AI PANEL */}
        {showAI && (

          <div
            className="
           fixed
bottom-20 md:bottom-32

right-2 md:right-6

w-[94vw] md:w-[360px]

max-w-[360px]

h-[68vh] md:h-[520px]

            bg-white/90 backdrop-blur-2xl

            border border-white/60

          rounded-[28px] md:rounded-[35px]

            shadow-[0_20px_80px_rgba(0,0,0,0.2)]

            flex flex-col overflow-hidden

            z-50

            animate-[fadeIn_.3s_ease]
          "
          >

            {/* HEADER */}
            <div
              className="
             bg-gradient-to-r
from-black
via-gray-900
to-indigo-900 text-white

             p-4 md:p-5

              flex items-center justify-between
            "
            >

              <div>

                <h2
                  className="
                 font-black text-lg md:text-xl
                "
                >
                  Cartify AI ✨
                </h2>

               
                
                  <div className="flex items-center gap-2">

  <div
    className="
    w-2 h-2
    bg-green-400
    rounded-full
    animate-pulse
  "
  />

  <p
    className="
  text-xs md:text-sm text-gray-300
  "
  >
    AI Online • Premium Shopping Assistant
  </p>

</div>
                
              </div>

              <button
                onClick={() =>
                  setShowAI(false)
                }

                className="
                text-2xl
                hover:rotate-90
                transition duration-300
              "
              >
                ×
              </button>
            </div>

  {/* CHAT */}
<div
  className="
  px-4 py-3

  flex flex-wrap gap-2

  border-b
"
>

  {[
    "Best Sneakers",
    "Premium Products",
    "Electronics",
    "Beauty Products",
  ].map((item) => (

    <button
      key={item}

      onClick={() => {

  setInput(item);

  setTimeout(() => {
    handleAI();
  }, 100);

}}
      className="
     px-3 md:px-4 py-2

      bg-gray-100

      rounded-full

      text-[11px] md:text-xs font-semibold

      hover:bg-black
      hover:text-white

      transition-all
    "
    >
      {item}
    </button>

  ))}

</div>
<div
  className="
  flex-1 overflow-y-auto
  p-3 md:p-5 space-y-4
"
>
<div
  className="
  bg-gradient-to-r
  from-indigo-50
  to-blue-50

  p-3 md:p-4

  rounded-2xl

  border border-indigo-100
"
>

  <h3
    className="
    font-black
text-base md:text-lg
  "
  >
    👋 Welcome to Cartify AI
  </h3>

  <p
    className="
    text-sm text-gray-600 mt-1
  "
  >
    Ask for products, budgets,
    categories and recommendations.
  </p>

</div>
  {messages.map((msg, i) => (

    <div
      key={i}

      className={`
      max-w-[85%]
    p-3 md:p-4 rounded-2xl md:rounded-3xl

      text-sm leading-7
      shadow-lg

      ${
        msg.role === "user"

          ? `
           bg-gradient-to-r
from-black
via-gray-900
to-indigo-900
text-white
            ml-auto
          `

          : `
            bg-gray-100 text-gray-800
          `
      }
    `}
    >

      <div className="whitespace-pre-line">
        {msg.text}
      </div>

      {/* PRODUCTS */}
      {msg.products?.length > 0 && (

        <div className="mt-4 space-y-3">

          {msg.products.map((product) => (

            <div
              key={product._id}

              className="
              bg-white rounded-2xl
              border border-gray-200
              overflow-hidden
              shadow-md
            "
            >

              <img
                src={product.image}
                alt={product.name}

                className="
                w-full h-28 md:h-32 object-cover
              "
              />

              <div className="p-3">

                <h3
                  className="
                  font-bold text-sm text-black
                "
                >
                  {product.name}
                </h3>

                <p
                  className="
                  text-base md:text-lg font-black mt-1
                "
                >
                  ₹{product.price}
                </p>

                <button
                  onClick={() =>
                    addToCart(product)
                  }

                  className="
                  mt-3 w-full py-2 rounded-xl

                 bg-gradient-to-r
from-black
via-gray-900
to-indigo-900 text-white

                  text-sm font-semibold

                  hover:scale-[1.02]

                  transition-all
                "
                >
                  Add to Cart 🛒
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  ))}

  {/* THINKING */}
  {thinking && (

    <div
      className="
      bg-gray-100 text-gray-800
      p-3 md:p-4 rounded-2xl md:rounded-3xl
      text-sm shadow-lg
      max-w-[85%]
    "
    >

      <div className="flex gap-1 items-center">

        <span>
          Cartify AI is thinking
        </span>

        <div className="flex gap-1">

          <span className="animate-bounce">
            .
          </span>

          <span
            className="animate-bounce"
            style={{
              animationDelay: "0.2s",
            }}
          >
            .
          </span>

          <span
            className="animate-bounce"
            style={{
              animationDelay: "0.4s",
            }}
          >
            .
          </span>
        </div>
      </div>
    </div>
  )}

</div>

            {/* INPUT */}
            <div
              className="
             p-3 md:p-4 border-t

              flex gap-3
            "
            >

              <input
                type="text"

                value={input}

                onChange={(e) =>
                  setInput(e.target.value)
                }

                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleAI();
                  }
                }}

                placeholder="Ask Cartify AI..."

                className="
                flex-1 px-3 md:px-4 py-2.5 md:py-3

                rounded-2xl border

                outline-none

                focus:ring-2
                focus:ring-black

                transition-all duration-300
              "
              />
<button
  onClick={startListening}

  className={`
  px-3 md:px-4 rounded-2xl

  ${
    listening

      ? `
        bg-red-500
        animate-pulse
      `

      : `
        bg-gray-200
      `
  }

  transition-all duration-300
`}
>
  🎤
</button>
              <button
                onClick={handleAI}

                className="
                px-4 md:px-5 rounded-2xl

                bg-black text-white

                hover:scale-105

                transition-all duration-300
              "
              >
                ➤
              </button>
            </div>
          </div>
        )}
      </div>
    </Router>
  );
}

export default App;
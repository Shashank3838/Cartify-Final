import { useState, useRef } from "react";

function AdminAddProduct() {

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

  // =============================
  // AUTO FETCH IMAGE
  // =============================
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

  // =============================
  // ADD PRODUCT
  // =============================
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
      formData.append(
        "productNumber",
        productNumber
      );
      formData.append(
        "serialNumber",
        serialNumber
      );

      formData.append(
        "variants",
        JSON.stringify(
          variants.filter(
            (v) =>
              v.name.trim() &&
              v.value.trim()
          )
        )
      );

      if (image instanceof File) {

        formData.append(
          "image",
          image
        );

      } else if (
        typeof image === "string"
      ) {

        formData.append(
          "imageUrl",
          image
        );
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

     console.log("Product Added Successfully");

// Later we'll connect your custom popup
    } catch (error) {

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

  return (

<div className="min-h-screen
bg-[#f5f7fb]

pt-32 md:pt-36

px-4 md:px-6

pb-8">

  <div className="max-w-4xl mx-auto">
     <form
              onSubmit={handleAddProduct}

className="
bg-white

rounded-[28px] md:rounded-[35px]

p-5 md:p-10

shadow-xl
"
            >

              <h2
                className="
              text-3xl md:text-4xl

text-center

font-black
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

                <div className="grid
grid-cols-1
sm:grid-cols-2
gap-4">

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

               <div className="grid
grid-cols-1
sm:grid-cols-2
gap-4">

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

 rounded-[22px] md:rounded-[25px]

p-5 md:p-8

text-center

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

    <div className="text-4xl md:text-5xl

mb-4">
      📸
    </div>

    <h3
      className="
     text-lg md:text-xl

font-black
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

      px-5 md:px-6

py-3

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

  <h3 className="text-lg md:text-xl

font-black">
    Product Variants
  </h3>

  {variants.map((variant, index) => (

    <div
      key={index}
      className="grid
grid-cols-1
sm:grid-cols-2
gap-4"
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
   w-full sm:w-auto

px-6

py-3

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
                   w-full

h-48 md:h-56

                    object-cover
                    rounded-[22px] md:rounded-[25px]
                  "
                  />
                )}

                <button
                  className="
                 w-full

py-4 md:py-5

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

</div>

              );

}
export default AdminAddProduct;
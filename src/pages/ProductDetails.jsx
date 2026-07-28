import { useParams, useNavigate } from "react-router-dom";
import {
  Star,
  ShoppingCart,
  Truck,
  ShieldCheck,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

function ProductDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  // Same product data (Later we'll move it to products.js)
  const products = [
    {
      id: 1,
      category: "Electronics",
      name: "Wireless Bluetooth Headphones",
      price: 99.99,
      rating: 5,
      reviews: 120,
      image: "https://picsum.photos/600?1",
      description:
        "Premium wireless Bluetooth headphones with active noise cancellation, crystal clear sound, and up to 30 hours of battery life.",
    },
    {
      id: 2,
      category: "Electronics",
      name: "Smart Watch Series 5",
      price: 299.99,
      rating: 4,
      reviews: 85,
      image: "https://picsum.photos/600?2",
      description:
        "Smart watch with GPS, heart-rate tracking and fitness monitoring.",
    },
    {
      id: 3,
      category: "Clothing",
      name: "Cotton T-Shirt",
      price: 24.99,
      rating: 4,
      reviews: 190,
      image: "https://picsum.photos/600?3",
      description:
        "Premium cotton t-shirt made from breathable fabric.",
    },
  ];

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <h1 className="text-white text-4xl text-center mt-20">
        Product Not Found
      </h1>
    );
  }

  return (
    <div className="min-h-screen bg-[#0c0c12] text-white px-8 py-10">

      {/* Breadcrumb */}

      <p className="text-gray-400 mb-10">
        Products / {product.category} / {product.name}
      </p>

      {/* Main */}

      <div className="grid lg:grid-cols-2 gap-12">

        {/* Left */}

        <div className="bg-white rounded-3xl p-12">

          <img
            src={product.image}
            alt={product.name}
            className="w-full h-[450px] object-contain"
          />

        </div>

        {/* Right */}

        <div>

          <span className="bg-[#1d1d30] px-4 py-2 rounded-full text-sm">
            {product.category}
          </span>

          <h1 className="text-5xl font-bold mt-6">
            {product.name}
          </h1>

          {/* Rating */}

          <div className="flex items-center gap-2 mt-5">

            {[...Array(5)].map((_, i) => (

              <Star
                key={i}
                size={18}
                className={
                  i < product.rating
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-500"
                }
              />

            ))}

            <span className="text-gray-400">
              ({product.reviews} Reviews)
            </span>

          </div>

          {/* Price */}

          <h2 className="text-lime-400 text-6xl font-bold mt-8">
            ${product.price}
          </h2>

          {/* Description */}

          <p className="text-gray-400 leading-8 mt-8">
            {product.description}
          </p>

          {/* Button */}

          <button className="mt-10 bg-lime-400 text-black px-8 py-4 rounded-2xl flex items-center gap-3 font-semibold hover:bg-lime-500 transition">

            <ShoppingCart size={20} />

            Add To Cart

          </button>

        </div>

      </div>

      {/* Features */}

      <div className="grid md:grid-cols-3 gap-6 mt-16">

        <div className="border border-gray-700 rounded-3xl p-6 flex gap-4 items-center">

          <Truck className="text-lime-400" />

          <div>

            <h3 className="font-semibold">
              Free Delivery
            </h3>

            <p className="text-gray-400 text-sm">
              Orders over $100
            </p>

          </div>

        </div>

        <div className="border border-gray-700 rounded-3xl p-6 flex gap-4 items-center">

          <ShieldCheck className="text-blue-400" />

          <div>

            <h3 className="font-semibold">
              Secure Payment
            </h3>

            <p className="text-gray-400 text-sm">
              100% Protected
            </p>

          </div>

        </div>

        <div className="border border-gray-700 rounded-3xl p-6 flex gap-4 items-center">

          <RotateCcw className="text-orange-400" />

          <div>

            <h3 className="font-semibold">
              Easy Returns
            </h3>

            <p className="text-gray-400 text-sm">
              30-Day Return Policy
            </p>

          </div>

        </div>

      </div>

      {/* Previous / Next */}

      <div className="flex justify-between mt-14">

        <button
          onClick={() =>
            navigate(`/products/${Number(id) - 1}`)
          }
          className="flex items-center gap-2 border border-gray-700 px-6 py-3 rounded-xl"
        >

          <ChevronLeft />

          Previous

        </button>

        <button
          onClick={() =>
            navigate(`/products/${Number(id) + 1}`)
          }
          className="flex items-center gap-2 border border-gray-700 px-6 py-3 rounded-xl"
        >

          Next

          <ChevronRight />

        </button>

      </div>

    </div>
  );
}

export default ProductDetails;
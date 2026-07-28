import { ShoppingBag } from "lucide-react";

function ProductRow({ product }) {
  return (
    <div className="flex items-center justify-between border border-gray-200 rounded-2xl px-4 py-3 hover:shadow-md transition-all duration-300">

      {/* Left Side */}

      <div className="flex items-center gap-4">

        <img
          src={product.image}
          alt={product.name}
          className="w-12 h-12 rounded-lg object-cover"
        />

        <div>


          <p className="text-lime-500 font-semibold">
            ${product.price}
          </p>

        </div>

      </div>

      {/* Right Side */}

      <button className="w-10 h-10 rounded-xl bg-lime-100 text-lime-600 flex items-center justify-center hover:bg-lime-500 hover:text-white transition">

        <ShoppingBag size={18} />

      </button>

    </div>
  );
}

export default ProductRow;
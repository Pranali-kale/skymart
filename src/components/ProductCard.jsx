import { ShoppingCart, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

function ProductCard({ product }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/products/${product.id}`)}
      className="bg-[#16161f] rounded-3xl overflow-hidden border border-gray-800 hover:border-lime-400 transition cursor-pointer"
    >
      {/* Image */}
      <div className="bg-white p-5 relative">
        <span className="absolute top-3 left-3 bg-[#2c2c44] text-white text-xs px-3 py-1 rounded-full">
          {product.category}
        </span>

        <img
          src={product.image}
          alt={product.name}
          className="w-full h-52 object-contain"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-gray-500 text-sm">{product.category}</p>

        <h2 className="text-white font-semibold text-lg mt-1 h-14">
          {product.name}
        </h2>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={14}
              className={
                i < Math.floor(product.rating)
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-gray-500"
              }
            />
          ))}

          <span className="text-gray-500 text-sm ml-1">
            ({product.reviews})
          </span>
        </div>

        <hr className="border-gray-700 my-4" />

        <div className="flex justify-between items-center">
          <h3 className="text-xl font-bold text-lime-400">
            ${product.price}
          </h3>

          <button
            onClick={(e) => {
              e.stopPropagation();
            }}
            className="bg-lime-400 hover:bg-lime-500 text-black px-5 py-2 rounded-full flex items-center gap-2 font-medium"
          >
            <ShoppingCart size={18} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
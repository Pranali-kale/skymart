import ProductRow from "./ProductRow";
import { ArrowRight } from "lucide-react";

function ProductSection({ title, icon, products }) {
  return (
    <div className="bg-white rounded-[30px] p-6">

      {/* Header */}

      <div className="flex justify-between items-center mb-6">

        <div className="flex items-center gap-2">

          {icon}

          <h2 className="text-3xl font-bold text-gray-900">
            {title}
          </h2>

        </div>

        <button className="flex items-center gap-2 text-lime-500 font-medium">

          See all

          <ArrowRight size={16} />

        </button>

      </div>

      {/* Product List */}

      <div className="space-y-4">

        {products.map((product) => (

          <ProductRow
            key={product.id}
            product={product}
          />

        ))}

      </div>

    </div>
  );
}

export default ProductSection;
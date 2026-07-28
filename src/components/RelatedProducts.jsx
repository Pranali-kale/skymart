import ProductCard from "./ProductCard";

function RelatedProducts({ products, currentProductId }) {
  const relatedProducts = products
    .filter((product) => product.id !== currentProductId)
    .slice(0, 4);

  return (
    <section className="mt-20">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-4xl font-bold text-white">
          Related Products
        </h2>

        <button className="text-lime-400 hover:text-lime-300 transition">
          View All →
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-7">
        {relatedProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}

export default RelatedProducts;
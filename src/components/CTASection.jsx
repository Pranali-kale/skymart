import { ShoppingBag, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

function CTASection() {
  return (
    <section className="px-8 py-16">

      <div className="max-w-6xl mx-auto bg-[#181818] border border-gray-700 rounded-[32px] p-1 text-center">

        {/* Icon */}

        <div className="w-20 h-20 rounded-3xl bg-lime-400 flex items-center justify-center mx-auto mb-5">
          <ShoppingBag size={36} className="text-black" />
        </div>

        {/* Heading */}

        <h2 className="text-3xl font-bold text-white">
          Ready to Shop?
        </h2>

        {/* Description */}

        <p className="text-gray-400 text-md max-w-2xl mx-auto mt-6 leading-8">
          Explore thousands of carefully selected products with
          fast delivery, secure payments, and unbeatable prices.
        </p>

        {/* Button */}

        <Link
          to="/shop"
          className="inline-flex items-center gap-3 mt-6 bg-lime-400 text-black font-semibold px-6 py-3 rounded-2xl hover:bg-lime-300 transition"
        >
          Browse Products
          <ArrowRight size={20} />
        </Link>

      </div>

    </section>
  );
}

export default CTASection;
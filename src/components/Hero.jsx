function Hero() {

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <section className="mx-8 mt-8 border border-white rounded-3xl p-10 bg-[#161616]">

      <div className="flex justify-between items-center">

        {/* Left */}

        <div>

          <p className="text-[#c8f400] uppercase tracking-widest mb">
            Good Afternoon👋
          </p>

          <h1 className="text-5xl font-bold leading-tight">
            Welcome back,
          </h1>

          <h1 className="text-5xl font-bold text-[#c8f400] mb-1">
            {user?.fullName}!
          </h1>

          <p className="text-gray-400 max-w-xl mb-2">
            Discover today's picks — hand-curated products across
            electronics, fashion and much more.
          </p>

          <div className="flex gap-3">

            <button className="bg-[#c8f400] text-black px-8 py-4 rounded-xl font-semibold">
              Shop Now
            </button>

            <button className="border border-gray-600 px-8 py-4 rounded-xl">
              View All Products
            </button>

          </div>

        </div>

        {/* Right */}

        <div className="space-y-5">

          <div className="border border-gray-700 rounded-2xl p-6 w-48 text-center">

            <h2 className="text-5xl font-bold text-[#c8f400]">
              20+
            </h2>

            <p className="text-gray-400 mt-2">
              Products Available
            </p>

          </div>

          <div className="border border-gray-700 rounded-2xl p-6 w-48 text-center">

            <h2 className="text-5xl font-bold">
              Free
            </h2>

            <p className="text-gray-400 mt-2">
              Delivery on ₹999+
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;
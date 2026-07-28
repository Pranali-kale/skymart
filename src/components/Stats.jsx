function Stats() {
  const stats = [
    {
      title: "10K+",
      subtitle: "Happy Customers",
    },
    {
      title: "500+",
      subtitle: "Premium Products",
    },
    {
      title: "99%",
      subtitle: "Customer Satisfaction",
    },
    {
      title: "24/7",
      subtitle: "Customer Support",
    },
  ];

  return (
    <section className="px-10 py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-[#1a1a1a] border border-gray-700 rounded-2xl p-8 text-center hover:border-lime-400 transition duration-300"
          >
            <h2 className="text-4xl font-bold text-lime-400">
              {item.title}
            </h2>

            <p className="text-gray-400 mt-3">
              {item.subtitle}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Stats;
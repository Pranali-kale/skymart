import { Zap, Shield, BadgeDollarSign } from "lucide-react";

function Features() {
  const features = [
    {
      id: 1,
      title: "Fast Delivery",
      subtitle: "Same-day on select items",
      icon: <Zap size={24} />,
      color: "text-lime-400",
    },
    {
      id: 2,
      title: "Secure Payments",
      subtitle: "100% encrypted checkout",
      icon: <Shield size={24} />,
      color: "text-blue-400",
    },
    {
      id: 3,
      title: "Best Prices",
      subtitle: "Price-match guarantee",
      icon: <BadgeDollarSign size={24} />,
      color: "text-green-400",
    },
  ];

  return (
    <section className="px-8 mt-12">

      <div className="grid md:grid-cols-3 gap-6">

        {features.map((item) => (

          <div
            key={item.id}
            className="border border-white rounded-3xl p-4 flex items-center gap-5 bg-[#151515]"
          >

            <div className={item.color}>
              {item.icon}
            </div>

            <div>

              <h3 className="text-white text-lg font-semibold">
                {item.title}
              </h3>

              <p className="text-gray-400 text-sm">
                {item.subtitle}
              </p>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Features;
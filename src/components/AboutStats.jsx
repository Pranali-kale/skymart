import {
  Package,
  Users,
  Star,
  Truck,
} from "lucide-react";

function AboutStats() {
  const stats = [
    {
      id: 1,
      icon: <Package size={26} />,
      value: "20K+",
      label: "Products",
      color: "text-lime-400",
    },
    {
      id: 2,
      icon: <Users size={26} />,
      value: "50K+",
      label: "Happy Customers",
      color: "text-yellow-400",
    },
    {
      id: 3,
      icon: <Star size={26} />,
      value: "4.9",
      label: "Avg. Rating",
      color: "text-yellow-400",
    },
    {
      id: 4,
      icon: <Truck size={26} />,
      value: "99%",
      label: "On-time Delivery",
      color: "text-lime-400",
    },
  ];

  return (
    <section className="px-8 py-10">

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {stats.map((item) => (

          <div
            key={item.id}
            className="border border-gray-600 rounded-3xl bg-[#181818] p-8 text-center hover:border-lime-400 transition duration-300"
          >

            {/* Icon */}

            <div className={`flex justify-center mb-5 ${item.color}`}>
              {item.icon}
            </div>

            {/* Value */}

            <h2 className="text-5xl font-bold text-white">
              {item.value}
            </h2>

            {/* Label */}

            <p className="text-gray-400 mt-3 text-lg">
              {item.label}
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default AboutStats;
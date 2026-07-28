import {
  ShieldCheck,
  Truck,
  HeartHandshake,
  Star,
} from "lucide-react";

function ValuesSection() {
  const values = [
    {
      id: 1,
      title: "Trust",
      description:
        "Every product is verified for quality and authenticity before listing.",
      icon: <ShieldCheck size={24} />,
      color: "text-lime-400",
      bg: "bg-lime-400/15",
    },
    {
      id: 2,
      title: "Speed",
      description:
        "We obsess over delivery times so your orders arrive when promised.",
      icon: <Truck size={24} />,
      color: "text-yellow-400",
      bg: "bg-yellow-400/15",
    },
    {
      id: 3,
      title: "Community",
      description:
        "Built around real customer feedback, not just business metrics.",
      icon: <HeartHandshake size={24} />,
      color: "text-lime-400",
      bg: "bg-lime-400/15",
    },
    {
      id: 4,
      title: "Quality",
      description:
        "We curate the best — no filler, no junk, just great products.",
      icon: <Star size={24} />,
      color: "text-yellow-400",
      bg: "bg-yellow-400/15",
    },
  ];

  return (
    <section className="px-8 py-10">

      {/* Heading */}

      <h2 className="text-5xl font-bold text-center mb-12">
        What We Stand For
      </h2>

      {/* Cards */}

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">

        {values.map((item) => (

          <div
            key={item.id}
            className="bg-[#181818] border border-gray-600 rounded-3xl p-8 hover:border-lime-400 transition duration-300"
          >

            <div className="flex gap-5">

              {/* Icon */}

              <div
                className={`w-14 h-14 rounded-2xl ${item.bg} flex items-center justify-center`}
              >
                <div className={item.color}>
                  {item.icon}
                </div>
              </div>

              {/* Text */}

              <div>

                <h3 className="text-2xl font-semibold text-white mb-2">
                  {item.title}
                </h3>

                <p className="text-gray-400 leading-7">
                  {item.description}
                </p>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default ValuesSection;
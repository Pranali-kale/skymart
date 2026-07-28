import { ShoppingBag, TrendingUp, Star, Tag } from "lucide-react";

function DashboardCards() {
  const cards = [
    {
      icon: <ShoppingBag size={24} />,
      color: "text-lime-400",
      bg: "bg-lime-400/15",
      number: "0",
      title: "Cart Items",
      subtitle: "In your bag",
    },
    {
      icon: <TrendingUp size={24} />,
      color: "text-sky-400",
      bg: "bg-sky-400/15",
      number: "$0.00",
      title: "Cart Value",
      subtitle: "Ready to checkout",
    },
    {
      icon: <Star size={24} />,
      color: "text-orange-400",
      bg: "bg-orange-400/15",
      number: "5",
      title: "Top Products",
      subtitle: "Highly Rated",
    },
    {
      icon: <Tag size={24} />,
      color: "text-violet-400",
      bg: "bg-violet-400/15",
      number: "6",
      title: "Categories",
      subtitle: "To Explore",
    },
  ];
  return (
    <section className="px-8 mt-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        {cards.map((card, index) => (

          <div
            key={index}
            className="bg-[#181818] border border-gray-700 rounded-3xl p-6 flex items-center gap-5 h-36 hover:border-lime-400 transition duration-300"
          >
            <div
              className={`w-14 h-14 p-2 rounded-xl ${card.bg} flex items-center justify-center`}
            >
              <div className={card.color}>
                {card.icon}
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <h2 className="text-4xl font-bold">
                {card.number}
              </h2>

              <h3 className="mt-2 text-xl font-semibold">
                {card.title}
              </h3>

              <p className="text-gray-400">
                {card.subtitle}
              </p>

            </div>
          </div>

        ))}

      </div>
    </section>
  );
}

export default DashboardCards;
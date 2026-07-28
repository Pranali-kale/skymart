import {
  Laptop,
  Shirt,
  Sofa,
  House,
  Dumbbell,
  Watch,
  ArrowRight,
} from "lucide-react";

function CategorySection() {
  const categories = [
    {
      id: 1,
      title: "Electronics",
      items: 17,
      icon: Laptop,
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
    {
      id: 2,
      title: "Clothing",
      items: 2,
      icon: Shirt,
      color: "text-pink-600",
      bg: "bg-pink-100",
    },
    {
      id: 3,
      title: "Furniture",
      items: 3,
      icon: Sofa,
      color: "text-orange-600",
      bg: "bg-orange-100",
    },
    {
      id: 4,
      title: "Home",
      items: 14,
      icon: House,
      color: "text-green-600",
      bg: "bg-green-100",
    },
    {
      id: 5,
      title: "Sports",
      items: 8,
      icon: Dumbbell,
      color: "text-red-600",
      bg: "bg-red-100",
    },
    {
      id: 6,
      title: "Accessories",
      items: 6,
      icon: Watch,
      color: "text-purple-600",
      bg: "bg-purple-100",
    },
  ];

  return (
    <section className="px-8 mt-12">

      {/* Heading */}

      <div className="flex justify-between items-center mb-8">
        <h2 className="text-4xl font-bold text-white">
          Shop by Category
        </h2>

        <button className="flex items-center gap-2 text-lime-400 font-medium hover:gap-3 transition-all">
          View All
          <ArrowRight size={18} />
        </button>
      </div>

      {/* Cards */}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {categories.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className="
                bg-[#F7F7F7]
                rounded-3xl
                p-6
                flex
                flex-col
                items-center
                justify-center
                hover:-translate-y-2
                hover:shadow-2xl
                transition-all
                duration-300
                cursor-pointer
              "
            >
              {/* Icon */}

              
                <Icon
                  className={item.color}
                  size={30}
                  strokeWidth={2.2}
                />
             

              {/* Title */}

              <h3 className="text-xl font-semibold text-gray-900">
                {item.title}
              </h3>

              {/* Items */}

              <p className="text-gray-500 mt-2 text-sm">
                {item.items} Items
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default CategorySection;
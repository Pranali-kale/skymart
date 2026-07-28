function CategoryCard({ category }) {
  const Icon = category.icon;

  return (
    <div className="bg-[#181818] border border-gray-700 rounded-3xl p-6 hover:border-lime-400 transition duration-300 cursor-pointer">

      <div
        className={`w-14 h-14 rounded-2xl ${category.bg} flex items-center justify-center mb-5`}
      >
        <Icon className={category.color} size={28} />
      </div>

      <h2 className="text-xl font-semibold">
        {category.title}
      </h2>

    </div>
  );
}

export default CategoryCard;
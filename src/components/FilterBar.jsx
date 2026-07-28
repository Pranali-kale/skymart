import { Search, ChevronDown } from "lucide-react";

function FilterBar({
  search,
  setSearch,
  category,
  setCategory,
  sort,
  setSort,
}) {
  return (
    <div className="bg-[#16161f] border border-gray-800 rounded-3xl p-6 flex flex-col lg:flex-row items-center justify-between gap-5">

      {/* Search Bar */}
      <div className="relative w-full lg:flex-1">

        <Search
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-[#0f0f17] border border-gray-700 rounded-xl py-4 pl-12 pr-4 text-white placeholder:text-gray-500 outline-none focus:border-lime-400 transition"
        />

      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">

        {/* Category Filter */}
        <div className="relative">

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="appearance-none bg-[#0f0f17] border border-gray-700 rounded-xl py-4 px-5 pr-12 text-white outline-none focus:border-lime-400 transition cursor-pointer"
          >
            <option value="All">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Accessories">Accessories</option>
            <option value="Clothing">Clothing</option>
            <option value="Furniture">Furniture</option>
            <option value="Home">Home</option>
          </select>

          <ChevronDown
            size={18}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />

        </div>

        {/* Sort Filter */}
        <div className="relative">

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="appearance-none bg-[#0f0f17] border border-gray-700 rounded-xl py-4 px-5 pr-12 text-white outline-none focus:border-lime-400 transition cursor-pointer"
          >
            <option value="Featured">Featured</option>
            <option value="Low">Price: Low to High</option>
            <option value="High">Price: High to Low</option>
            <option value="Top">Top Rated</option>
          </select>

          <ChevronDown
            size={18}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />

        </div>

      </div>

    </div>
  );
}

export default FilterBar;
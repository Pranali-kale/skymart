import { useState } from "react";
import { Search, ChevronDown } from "lucide-react";
import ProductCard from "../components/ProductCard";
import ProductGrid from "../components/ProductGrid";

function Shop() {
  const products = [
    {
      id: 1,
      name: "Wireless Bluetooth Headphones",
      category: "Electronics",
      price: 99.99,
      rating: 5,
      reviews: 120,
      image: "https://picsum.photos/300?1",
    },
    {
      id: 2,
      name: "Smart Watch Series 5",
      category: "Electronics",
      price: 299.99,
      rating: 4,
      reviews: 85,
      image: "https://picsum.photos/300?2",
    },
    {
      id: 3,
      name: "Comfortable Cotton T-Shirt",
      category: "Clothing",
      price: 24.99,
      rating: 4,
      reviews: 200,
      image: "https://picsum.photos/300?3",
    },
    {
      id: 4,
      name: "Ergonomic Office Chair",
      category: "Furniture",
      price: 199.99,
      rating: 5,
      reviews: 65,
      image: "https://picsum.photos/300?4",
    },
    {
      id: 5,
      name: "Stainless Steel Water Bottle",
      category: "Home",
      price: 34.99,
      rating: 4,
      reviews: 80,
      image: "https://picsum.photos/300?5",
    },
    {
      id: 6,
      name: "Gaming Mouse",
      category: "Electronics",
      price: 79.99,
      rating: 5,
      reviews: 95,
      image: "https://picsum.photos/300?6",
    },
    {
      id: 7,
      name: "Mechanical Keyboard",
      category: "Electronics",
      price: 149.99,
      rating: 5,
      reviews: 250,
      image: "https://picsum.photos/300?7",
    },
    {
      id: 8,
      name: "Professional Camera Lens",
      category: "Electronics",
      price: 599.99,
      rating: 5,
      reviews: 45,
      image: "https://picsum.photos/300?8",
    },
  ];

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("Featured");

  let filtered = [...products];

  if (category !== "All") {
    filtered = filtered.filter(
      (item) => item.category === category
    );
  }

  if (search !== "") {
    filtered = filtered.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (sort === "Low") {
    filtered.sort((a, b) => a.price - b.price);
  }

  if (sort === "High") {
    filtered.sort((a, b) => b.price - a.price);
  }

  if (sort === "Top") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  return (
    <div className="min-h-screen bg-[#0b0b10] px-8 py-10">

      {/* Heading */}

      <h1 className="text-6xl font-bold text-white">
        All Products
      </h1>

      <p className="text-gray-500 mt-2">
        {filtered.length} products found
      </p>

      {/* Search */}

      <div className="bg-[#14141d] border border-gray-700 rounded-3xl mt-8 p-5 flex flex-col lg:flex-row gap-5">

        <div className="flex-1 relative">

          <Search
            className="absolute left-5 top-4 text-gray-500"
            size={20}
          />

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full bg-[#0d0d15] rounded-xl py-4 pl-14 text-white outline-none"
          />

        </div>

        <div className="flex gap-5">

          <div className="relative">

            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value)
              }
              className="appearance-none bg-[#0d0d15] border border-lime-500 rounded-xl text-white px-6 py-4 pr-12"
            >
              <option>All</option>
              <option>Electronics</option>
              <option>Clothing</option>
              <option>Furniture</option>
              <option>Home</option>
            </select>

            <ChevronDown className="absolute right-4 top-4 text-white" />

          </div>

          <div className="relative">

            <select
              value={sort}
              onChange={(e) =>
                setSort(e.target.value)
              }
              className="appearance-none bg-[#0d0d15] border border-lime-500 rounded-xl text-white px-6 py-4 pr-12"
            >
              <option>Featured</option>
              <option value="Low">
                Price Low → High
              </option>

              <option value="High">
                Price High → Low
              </option>

              <option value="Top">
                Top Rated
              </option>
            </select>

            <ChevronDown className="absolute right-4 top-4 text-white" />

          </div>

        </div>

      </div>

      {/* Products */}
{/* 
      <div className="grid md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-7 mt-10">

        {filtered.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}

      </div> */}
<ProductGrid products={filtered} />
    </div>
  );
}

export default Shop;
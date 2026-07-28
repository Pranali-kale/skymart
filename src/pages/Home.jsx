import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import DashboardCards from "../components/DashboardCards";
import CategorySection from "../components/CategorySection";
import ProductSection from "../components/ProductSection";
import { Star, Zap } from "lucide-react";
import Features from "../components/Features";
import Footer from "../components/Footer";

function Home() {
  const topRated = [
  {
    id: 1,
    name: "Gaming Keyboard",
    price: "599.99",
    image: "https://picsum.photos/80?1",
  },
  {
    id: 2,
    name: "Monitor",
    price: "199.99",
    image: "https://picsum.photos/80?2",
  },
  {
    id: 3,
    name: "Laptop",
    price: "349.99",
    image: "https://picsum.photos/80?3",
  },
  {
    id: 4,
    name: "Smart TV",
    price: "49.99",
    image: "https://picsum.photos/80?4",
  },
  {
    id: 5,
    name: "Speaker",
    price: "149.99",
    image: "https://picsum.photos/80?5",
  },
];

const arrivals = [
  {
    id: 6,
    name: "Headphones",
    price: "99.99",
    image: "https://picsum.photos/80?6",
  },
  {
    id: 7,
    name: "Mouse",
    price: "299.99",
    image: "https://picsum.photos/80?7",
  },
  {
    id: 8,
    name: "T-Shirt",
    price: "24.99",
    image: "https://picsum.photos/80?8",
  },
  {
    id: 9,
    name: "Chair",
    price: "199.99",
    image: "https://picsum.photos/80?9",
  },
  {
    id: 10,
    name: "Bottle",
    price: "34.99",
    image: "https://picsum.photos/80?10",
  },
];
  return (
    <div className="min-h-screen bg-[#111111] text-white">
      <Navbar />
      <Hero />

      <DashboardCards />

      <CategorySection />
     <div className="grid lg:grid-cols-2 gap-8 mt-12 px-8">

        <ProductSection
          title="Top Rated"
          icon={<Star className="text-orange-500 fill-orange-500" size={20} />}
          products={topRated}
        />

        <ProductSection
          title="New Arrivals"
          icon={<Zap className="text-lime-500 fill-lime-500" size={20} />}
          products={arrivals}
        />

      </div>
<Features />

<Footer />

    </div>
  );
}

export default Home;
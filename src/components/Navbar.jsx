import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, LogOut, Zap } from "lucide-react";

function Navbar() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav className="flex justify-between items-center px-8 py-5 border-b border-gray-700 bg-[#111111]">

      {/* Logo */}

      <div className="flex items-center gap-3">

        <div className="w-11 h-11 rounded-2xl bg-[#c8f400]flex items-center justify-center">
          <Zap className="text-black" size={20} />
        </div>

        <h1 className="text-3xl font-bold text-white">
          Sky<span className="text-[#c8f400]">Mart</span>
        </h1>

      </div>

      {/* Navigation */}

      <ul className="flex gap-8 text-gray-300">

        <li>
          <Link to="/home" className="hover:text-[#c8f400]">
            Home
          </Link>
        </li>

        <li>
          <Link to="/shop" className="hover:text-[#c8f400]">
            Shop
          </Link>
        </li>

        <li>
          <Link to="/about" className="hover:text-[#c8f400]">
            About
          </Link>
        </li>

      </ul>

      {/* Right Side */}

      <div className="flex items-center gap-4">

        {/* User */}

        <div className="flex items-center gap-3 border border-gray-700 rounded-2xl px-3 py-2">

          <div className="w-10 h-10 rounded-xl bg-[#c8f400] flex items-center justify-center text-black font-bold">
            {user?.fullName?.charAt(0).toUpperCase()}
          </div>

          <p className="text-white">
            {user?.fullName}
          </p>

        </div>

        {/* Cart */}

        <button className="border border-gray-700 rounded-2xl p-3 hover:border-lime-400">

          <ShoppingCart className="text-white" size={22} />

        </button>

        {/* Logout */}

        <button
          onClick={logout}
          className="border border-gray-700 rounded-2xl p-3 hover:border-red-500"
        >

          <LogOut className="text-white" size={22} />

        </button>

      </div>

    </nav>
  );
}

export default Navbar;
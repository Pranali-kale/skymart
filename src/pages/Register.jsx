import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    // Save user in LocalStorage
    localStorage.setItem("user", JSON.stringify(form));

    alert("Account Created Successfully!");

    navigate("/");
  };

  return (
    <div className="min-h-screen bg-[#111111] flex items-center justify-center px-5">

      <div className="w-full max-w-md bg-[#171717] border border-gray-700 rounded-3xl p-4">

        {/* Logo */}

        <div className="flex items-center justify-center gap-3 mb-5">

          <div className="w-12 h-12 rounded-full bg-lime-400 flex items-center justify-center text-black font-bold text-xl">
            ⚡
          </div>

          <h1 className="text-4xl font-bold text-white">
            Sky<span className="text-lime-400">Mart</span>
          </h1>

        </div>

        {/* Heading */}

        <h2 className="text-4xl font-bold text-white mb-2">
          Create account
        </h2>

        <p className="text-gray-400 mb-4">
          Join SkyMart and start shopping
        </p>

        {/* Form */}

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={form.fullName}
            onChange={handleChange}
            required
            className="w-full mb-2 bg-[#222] border border-gray-700 rounded-xl px-5 py-2 text-white outline-none focus:border-lime-400"
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full mb-2 bg-[#222] border border-gray-700 rounded-xl px-5 py-2 text-white outline-none focus:border-lime-400"
          />

          <div className="relative mb-2">

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password (min 6 chars)"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full bg-[#222] border border-gray-700 rounded-xl px-5 py-2 text-white outline-none focus:border-lime-400"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {showPassword ? "Hide" : "Show"}
            </button>

          </div>

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
            required
            className="w-full mb-2 bg-[#222] border border-gray-700 rounded-xl px-5 py-2 text-white outline-none focus:border-lime-400"
          />

          <button
            type="submit"
            className="w-full bg-lime-400 text-black py-2 rounded-xl font-bold text-lg hover:bg-lime-300 duration-300"
          >
            Create Account →
          </button>

        </form>

        {/* Footer */}

        <p className="text-center mt-8 text-gray-400">

          Already have an account?{" "}

          <Link
            to="/"
            className="text-lime-400 font-semibold hover:underline"
          >
            Sign In
          </Link>

        </p>

      </div>

    </div>
  );
}
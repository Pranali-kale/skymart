import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    //   const handleSubmit = (e) => {
    //     e.preventDefault();

    //     console.log({
    //       email,
    //       password,
    //     });
    const handleSubmit = (e) => {
        e.preventDefault();

        const savedUser = JSON.parse(localStorage.getItem("user"));

        if (
            savedUser &&
            savedUser.email === email &&
            savedUser.password === password
        ) {
            alert("Login Successful!");
            navigate("/home");
        } else {
            alert("Invalid Email or Password!");
        }
    };

    // Later we'll add login logic here
// };

return (
    <div className="min-h-screen bg-[#111111] text-white grid grid-cols-1 lg:grid-cols-2">

        {/* LEFT SECTION */}

        <div className="flex flex-col justify-between p-10">

            {/* Logo */}

            <div className="flex items-center gap-3">

                <div className="w-11 h-11 rounded-2xl bg-lime-400 flex items-center justify-center text-black font-bold">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-zap text-ink fill-ink"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path></svg>
                </div>

                <h1 className="text-2xl font-bold">
                    Sky<span className="text-lime-400">Mart</span>
                </h1>

            </div>

            {/* Hero */}

            <div className="max-w-lg">

                <p className="uppercase text-lime-400 tracking-widest text-sm font-semibold mb-5">
                    Welcome Back
                </p>

                <h1 className="text-6xl font-bold leading-tight">
                    Shop the future.
                </h1>

                <h1 className="text-6xl font-bold text-lime-400 mb-8">
                    Today.
                </h1>

                <p className="text-gray-400 text-lg">
                    Thousands of products, lightning-fast delivery and prices that
                    make your wallet happy.
                </p>

            </div>

            {/* Stats */}

            <div className="grid grid-cols-3 gap-5">

                <div className="border border-gray-600 rounded-2xl p-6 text-center">
                    <h2 className="text-3xl font-bold text-lime-400">20K+</h2>
                    <p className="text-gray-400 mt-2">Products</p>
                </div>

                <div className="border border-gray-600 rounded-2xl p-6 text-center">
                    <h2 className="text-3xl font-bold text-lime-400">50K+</h2>
                    <p className="text-gray-400 mt-2">Users</p>
                </div>

                <div className="border border-gray-600 rounded-2xl p-6 text-center">
                    <h2 className="text-3xl font-bold text-lime-400">4.9★</h2>
                    <p className="text-gray-400 mt-2">Rating</p>
                </div>

            </div>

        </div>

        {/* RIGHT SECTION */}

        <div className="flex justify-center items-center border-l border-gray-700">

            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md bg-[#171717] border border-gray-700 rounded-3xl p-10"
            >

                <h2 className="text-4xl font-bold mb-2">
                    Sign In
                </h2>

                <p className="text-gray-400 mb-8">
                    Enter your credentials to continue
                </p>

                {/* Email */}

                <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full mb-5 bg-[#222] border border-gray-700 rounded-xl px-5 py-4 outline-none focus:border-lime-400"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                {/* Password */}

                <input
                    type="password"
                    placeholder="Password"
                    className="w-full mb-8 bg-[#222] border border-gray-700 rounded-xl px-5 py-4 outline-none focus:border-lime-400"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                {/* Button */}

                <button
                    className="w-full bg-lime-400 text-black py-4 rounded-xl font-bold text-lg hover:bg-lime-300 duration-300"
                >
                    Sign In →
                </button>

                <p className="text-center mt-8 text-gray-400">

                    Don't have an account?{" "}

                    <Link
                        to="/register"
                        className="text-lime-400 font-semibold hover:underline"
                    >
                        Create one
                    </Link>

                </p>

            </form>

        </div>

    </div>
);

}
export default Login;
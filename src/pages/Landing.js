import { Link } from "react-router-dom";
import heroImg from "../assets/hero.png";

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#2d2a5a] text-white relative overflow-hidden">

      {/* NAVBAR */}
      <div className="flex justify-between items-center px-10 py-6 relative z-10">
        <h1 className="text-lg font-semibold">Picksell</h1>

        <div className="hidden md:flex gap-8 text-gray-300">
          <span>Catalogue</span>
          <span className="text-green-400 border-b-2 border-green-400 pb-1">
            Business
          </span>
          <span>Shopping</span>
        </div>

        <div className="flex gap-3">
          <Link to="/auth">
            <button className="border px-4 py-1 rounded-lg">
              Sign in
            </button>
          </Link>
          <Link to="/auth">
            <button className="border px-4 py-1 rounded-lg">
              Get Started
            </button>
          </Link>
        </div>
      </div>

      {/* HERO */}
      <div className="flex flex-col md:flex-row items-center px-10 pt-16 pb-24 relative z-10">

        {/* LEFT */}
        <div className="flex-1">
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            The hassle-free platform <br />
            to sell globally for less
          </h1>

          <p className="text-gray-300 mb-6">
            Connect your bank account and start selling to the world today!
          </p>

          <div className="flex gap-4">
            <Link to="/auth">
              <button className="bg-yellow-400 text-black px-6 py-2 rounded-lg font-semibold">
                Get Started
              </button>
            </Link>

            <button className="border px-6 py-2 rounded-lg">
              Book a demo
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex-1 flex justify-center relative mt-10 md:mt-0">
          <img
            src={heroImg}
            alt="hero"
            className="w-[320px] md:w-[420px] relative z-10 translate-y-6"
          />
        </div>
      </div>

      {/* CURVED LINE (FIXED) */}
      <div className="absolute bottom-24 left-0 w-full z-0">
        <svg viewBox="0 0 1440 320">
          <path
            fill="none"
            stroke="#2dd4bf"
            strokeWidth="3"
            d="M0,250 C300,350 900,100 1440,250"
          />
        </svg>
      </div>

      {/* FEATURES */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 px-10 pt-16 pb-20 relative z-10">

        {/* FEATURE 1 */}
        <div className="flex items-center gap-4">
          <div className="bg-white text-black p-4 rounded-xl">
            💻
          </div>
          <div>
            <h3 className="font-semibold">Instant Web & App</h3>
            <p className="text-gray-300 text-sm">
              Start selling today
            </p>
          </div>
        </div>

        {/* FEATURE 2 */}
        <div className="flex items-center gap-4">
          <div className="bg-white text-black p-4 rounded-xl">
            %
          </div>
          <div>
            <h3 className="font-semibold">Integrated payments</h3>
            <p className="text-gray-300 text-sm">
              &lt;1% transaction fees
            </p>
          </div>
        </div>

        {/* FEATURE 3 */}
        <div className="flex items-center gap-4">
          <div className="bg-white text-black p-4 rounded-xl">
            🚚
          </div>
          <div>
            <h3 className="font-semibold">
              Integrated global delivery
            </h3>
            <p className="text-gray-300 text-sm">
              Live tracking
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
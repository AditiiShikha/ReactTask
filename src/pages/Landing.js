export default function Landing() {
  return (
    <div className="min-h-screen bg-[#2d2a5a] text-white">

      {/* NAVBAR */}
      <div className="flex justify-between items-center px-8 py-6">
        <h1 className="text-xl font-bold">Picksell</h1>

        <div className="hidden md:flex gap-6 text-gray-300">
          <span>Catalogue</span>
          <span className="text-green-400">Business</span>
          <span>Shopping</span>
        </div>

        <div className="flex gap-3">
          <button className="border px-4 py-1 rounded-lg">
            Sign in
          </button>
          <button className="bg-white text-black px-4 py-1 rounded-lg">
            Get Started
          </button>
        </div>
      </div>

      {/* HERO */}
      <div className="flex flex-col md:flex-row items-center px-8 md:px-16 py-20">

        {/* LEFT */}
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            The hassle-free platform <br />
            to sell globally for less
          </h1>

          <p className="mb-6 text-gray-300">
            Connect your bank account and start selling to the world today!
          </p>

          <div className="flex gap-4">
            <button className="bg-yellow-400 text-black px-6 py-2 rounded-lg font-semibold">
              Get Started
            </button>
            <button className="border px-6 py-2 rounded-lg">
              Book a demo
            </button>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex-1 mt-10 md:mt-0 flex justify-center">
          <div className="w-40 h-40 bg-yellow-300 rounded-2xl rotate-12"></div>
        </div>
      </div>

      {/* FEATURES */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-8 md:px-16 pb-16">

        <div className="bg-white/10 p-6 rounded-xl">
          <h3 className="font-semibold">Instant Web & App</h3>
          <p className="text-sm text-gray-300">Start selling today</p>
        </div>

        <div className="bg-white/10 p-6 rounded-xl">
          <h3 className="font-semibold">Integrated payments</h3>
          <p className="text-sm text-gray-300">
            &lt;1% transaction fees
          </p>
        </div>

        <div className="bg-white/10 p-6 rounded-xl">
          <h3 className="font-semibold">Global logistics</h3>
          <p className="text-sm text-gray-300">
            Live tracking
          </p>
        </div>

      </div>
    </div>
  );
}
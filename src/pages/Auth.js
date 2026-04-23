export default function Auth() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1e293b] to-[#0f172a] px-4">

      {/* CONTAINER */}
      <div className="w-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row">

        {/* LEFT PANEL */}
        <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-purple-500 to-indigo-600 p-10 flex-col justify-between">
          <h1 className="text-white text-2xl font-bold">AMU</h1>

          <p className="text-white text-lg">
            Capturing Moments,<br />Creating Memories
          </p>
        </div>

        {/* RIGHT PANEL */}
        <div className="w-full md:w-1/2 bg-[#1e293b] p-10 text-white">

          <h2 className="text-2xl font-semibold mb-2">
            Create an account
          </h2>

          <p className="text-sm text-gray-400 mb-6">
            Already have an account?{" "}
            <span className="underline cursor-pointer">Log in</span>
          </p>

          {/* NAME */}
          <div className="flex flex-col md:flex-row gap-3 mb-4">
            <input
              type="text"
              placeholder="First name"
              className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white outline-none focus:ring-2 focus:ring-purple-500"
            />
            <input
              type="text"
              placeholder="Last name"
              className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* EMAIL */}
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-2 mb-4 rounded-lg bg-gray-700 text-white outline-none focus:ring-2 focus:ring-purple-500"
          />

          {/* PASSWORD */}
          <input
            type="password"
            placeholder="Enter your password"
            className="w-full px-4 py-2 mb-4 rounded-lg bg-gray-700 text-white outline-none focus:ring-2 focus:ring-purple-500"
          />

          {/* TERMS */}
          <div className="flex items-center gap-2 text-sm mb-4">
            <input type="checkbox" />
            <span>
              I agree to{" "}
              <span className="underline">Terms & Conditions</span>
            </span>
          </div>

          {/* BUTTON */}
          <button className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 py-2 rounded-lg font-semibold hover:opacity-90 transition">
            Create account
          </button>

          {/* DIVIDER */}
          <div className="flex items-center my-6">
            <div className="flex-1 h-px bg-gray-600"></div>
            <span className="px-2 text-sm text-gray-400">
              Or register with
            </span>
            <div className="flex-1 h-px bg-gray-600"></div>
          </div>

          {/* SOCIAL */}
          <div className="flex gap-3">
            <button className="flex-1 border border-gray-600 py-2 rounded-lg hover:bg-gray-700 transition">
              Google
            </button>
            <button className="flex-1 border border-gray-600 py-2 rounded-lg hover:bg-gray-700 transition">
              Apple
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
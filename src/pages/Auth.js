import { useNavigate } from "react-router-dom";

export default function Auth() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1e293b] to-[#0f172a] px-4">

      <div className="w-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row">

        {/* LEFT */}
        <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-purple-500 to-indigo-600 p-10 flex-col justify-between">
          <h1 className="text-white text-2xl font-bold">AMU</h1>
          <p className="text-white text-lg">
            Capturing Moments,<br />Creating Memories
          </p>
        </div>

        {/* RIGHT */}
        <div className="w-full md:w-1/2 bg-[#1e293b] p-10 text-white">

          <h2 className="text-2xl font-semibold mb-2">
            Create an account
          </h2>

          <p className="text-sm text-gray-400 mb-6">
            Already have an account?{" "}
            <span className="underline cursor-pointer">Log in</span>
          </p>

          <div className="flex flex-col md:flex-row gap-3 mb-4">
            <input
              placeholder="First name"
              className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white"
            />
            <input
              placeholder="Last name"
              className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white"
            />
          </div>

          <input
            placeholder="Email"
            className="w-full px-4 py-2 mb-4 rounded-lg bg-gray-700 text-white"
          />

          <input
            placeholder="Password"
            type="password"
            className="w-full px-4 py-2 mb-4 rounded-lg bg-gray-700 text-white"
          />

          <button
            onClick={() => navigate("/dashboard")}
            className="w-full bg-purple-600 py-2 rounded-lg font-semibold"
          >
            Create account
          </button>

        </div>
      </div>
    </div>
  );
}
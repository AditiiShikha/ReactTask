import Sidebar from "../components/Sidebar";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-[#f5f6fa]">

      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN */}
      <div className="flex-1 p-6">

        {/* TOP GRADIENT BAR */}
        <div className="bg-gradient-to-r from-purple-500 to-indigo-500 p-6 rounded-2xl text-white mb-6 flex justify-between items-center">
          <input
            placeholder="Search..."
            className="px-4 py-2 rounded-lg text-black w-1/3"
          />

          <div className="flex gap-6">
            <span>Wallet</span>
            <span>Invoices</span>
            <span>Hi, Shakir 👋</span>
          </div>
        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">

          {/* CARD 1 */}
          <div className="bg-gradient-to-r from-green-200 to-green-400 p-5 rounded-2xl shadow-md">
            <p className="text-sm text-gray-700">Card Number</p>
            <h2 className="text-lg font-bold mt-2">
              3829 4820 4629 5025
            </h2>
            <p className="text-xs mt-2">Anita Rose</p>
          </div>

          {/* CARD 2 */}
          <div className="bg-gradient-to-r from-orange-300 to-orange-500 p-5 rounded-2xl shadow-md text-white">
            <p className="text-sm">Your Saving Status</p>
            <h2 className="text-2xl font-bold mt-2">4.28%</h2>
            <p className="text-xs mt-2">Your spending increased</p>
          </div>

          {/* CARD 3 */}
          <div className="bg-gradient-to-r from-cyan-400 to-blue-500 p-5 rounded-2xl shadow-md text-white">
            <p className="text-sm">Working Balance</p>
            <h2 className="text-xl font-bold mt-2">
              PKR 9,250,000
            </h2>
          </div>

        </div>

        {/* LOWER SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* LEFT */}
          <div className="bg-white p-5 rounded-2xl shadow">
            <h2 className="font-semibold mb-4">Latest Transactions</h2>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Payment Sent</span>
                <span className="text-red-500">-$560</span>
              </div>

              <div className="flex justify-between">
                <span>Salary</span>
                <span className="text-green-500">+$12,000</span>
              </div>

              <div className="flex justify-between">
                <span>Money Transfer</span>
                <span className="text-red-500">-$3,000</span>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="bg-white p-5 rounded-2xl shadow">
            <h2 className="font-semibold mb-4">Upcoming Transactions</h2>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Water Bill</span>
                <span className="text-red-500">-$280</span>
              </div>

              <div className="flex justify-between">
                <span>Electric Bill</span>
                <span className="text-red-500">-$480</span>
              </div>

              <div className="flex justify-between">
                <span>Income</span>
                <span className="text-green-500">+$500</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
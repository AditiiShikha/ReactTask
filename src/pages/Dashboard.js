import Sidebar from "../components/Sidebar";
import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Mon", value: 200 },
  { name: "Tue", value: 400 },
  { name: "Wed", value: 300 },
  { name: "Thu", value: 500 },
  { name: "Fri", value: 250 },
];

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-[#f3f4f8]">

      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN */}
      <div className="flex-1 p-6">

        {/* TOPBAR */}
        <div className="bg-gradient-to-r from-purple-500 to-indigo-500 p-6 rounded-2xl text-white mb-6 flex justify-between items-center shadow-lg">

          <input
            placeholder="Search..."
            className="px-4 py-2 rounded-lg text-black w-1/3 outline-none"
          />

          <div className="flex gap-6 items-center">
            <span>Wallet</span>
            <span>Invoices</span>
            <span className="font-semibold">Hi, Shakir 👋</span>
          </div>
        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">

          {/* CARD 1 */}
          <div className="bg-gradient-to-br from-green-100 to-green-300 p-5 rounded-2xl shadow-md">
            <p className="text-sm text-gray-600">Card Number</p>
            <h2 className="text-lg font-bold mt-2">
              3829 4820 4629 5025
            </h2>
            <p className="text-xs mt-2">Anita Rose</p>
          </div>

          {/* CARD 2 */}
          <div className="bg-gradient-to-br from-orange-400 to-orange-500 p-5 rounded-2xl shadow-md text-white">
            <p className="text-sm">Your Saving Status</p>
            <h2 className="text-2xl font-bold mt-2">4.28%</h2>
            <p className="text-xs mt-2">Spending increased</p>
          </div>

          {/* CARD 3 */}
          <div className="bg-gradient-to-br from-cyan-400 to-blue-500 p-5 rounded-2xl shadow-md text-white">
            <p className="text-sm">Working Balance</p>
            <h2 className="text-xl font-bold mt-2">
              PKR 9,250,000
            </h2>
          </div>

        </div>

        {/* CHART + STATS */}
        <div className="bg-white p-6 rounded-2xl shadow-lg">

          <h2 className="font-semibold mb-4">Spending Overview</h2>

          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={data}>
              <XAxis dataKey="name" />
              <Tooltip />
              <Bar dataKey="value" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>

        </div>

      </div>
    </div>
  );
}
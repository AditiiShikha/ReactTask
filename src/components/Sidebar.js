export default function Sidebar() {
  return (
    <div className="w-64 bg-white p-6 shadow-md flex flex-col justify-between">

      {/* TOP SECTION */}
      <div>
        <h1 className="text-xl font-bold mb-8">Super Finiti</h1>

        <p className="text-xs text-gray-400 mb-3">Main Navigation</p>
        <ul className="space-y-4 text-gray-600 mb-6">
          <li className="hover:text-purple-600 cursor-pointer">Dashboard</li>
          <li className="hover:text-purple-600 cursor-pointer">Transactions</li>
          <li className="hover:text-purple-600 cursor-pointer">Contacts</li>
          <li className="hover:text-purple-600 cursor-pointer">Features</li>
          <li className="hover:text-purple-600 cursor-pointer">Library</li>
        </ul>

        <p className="text-xs text-gray-400 mb-3">Settings & Schedule</p>
        <ul className="space-y-4 text-gray-600">
          <li className="hover:text-purple-600 cursor-pointer">Base Wallet</li>
          <li className="hover:text-purple-600 cursor-pointer">My Contacts</li>
          <li className="hover:text-purple-600 cursor-pointer">Invoices</li>
          <li className="hover:text-purple-600 cursor-pointer">Schedules</li>
        </ul>
      </div>

      {/* HELP CENTER */}
      <div className="mt-10 bg-gradient-to-br from-orange-200 to-orange-300 p-5 rounded-2xl text-sm shadow-md">
        <p className="font-semibold mb-1">Help Center</p>
        <p className="text-xs mb-3">
          Having trouble? Please contact us for more questions.
        </p>

        <button className="bg-white px-4 py-1 rounded-lg text-sm font-medium shadow">
          Go to Help Center
        </button>
      </div>

    </div>
  );
}
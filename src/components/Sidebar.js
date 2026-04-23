export default function Sidebar() {
  return (
    <div className="w-64 bg-white p-6 hidden md:block rounded-r-2xl shadow-md">

      <h1 className="text-xl font-bold mb-8">Super Finiti</h1>

      <ul className="space-y-4 text-gray-600">
        <li className="hover:text-purple-600 cursor-pointer">Dashboard</li>
        <li className="hover:text-purple-600 cursor-pointer">Transactions</li>
        <li className="hover:text-purple-600 cursor-pointer">Contacts</li>
        <li className="hover:text-purple-600 cursor-pointer">Invoices</li>
      </ul>

      <div className="mt-10 p-4 bg-orange-200 rounded-xl text-sm">
        <p className="font-semibold">Help Center</p>
        <p className="text-xs mt-1">Need help? Contact us</p>
        <button className="mt-2 bg-white px-3 py-1 rounded">
          Go to help
        </button>
      </div>
    </div>
  );
}
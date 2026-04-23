export default function Topbar() {
  return (
    <div className="flex justify-between items-center mb-6">

      <input
        placeholder="Search..."
        className="px-4 py-2 rounded-lg bg-white shadow w-1/3"
      />

      <div className="flex items-center gap-4">
        <span>Wallet</span>
        <span>Invoices</span>
        <span className="font-semibold">Hi, Shakir 👋</span>
      </div>

    </div>
  );
}
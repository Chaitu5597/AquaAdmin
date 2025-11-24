import { Plus } from "lucide-react";

export default function Header({ title = "Dashboard" }) {
  return (
    <header className="bg-white shadow-md px-8 py-6 flex justify-between items-center border-b">
      <h2 className="text-3xl font-bold text-gray-800">{title}</h2>
      <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full flex items-center gap-3 shadow-lg transition">
        <Plus size={22} />
        Add New
      </button>
    </header>
  );
}
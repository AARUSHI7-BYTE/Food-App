import { Link } from "react-router-dom";

function ChefDashboard() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Chef Dashboard</h1>

      <div className="flex gap-6">
        <Link
          to="/addfood"
          className="bg-amber-500 text-white px-6 py-3 rounded-lg hover:bg-amber-600"
        >
          ➕ Add New Food Item
        </Link>

        <button className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600">
          📦 View All Orders
        </button>

        <button className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600">
          🍽 View Menu Items
        </button>
      </div>
    </div>
  );
}

export default ChefDashboard;
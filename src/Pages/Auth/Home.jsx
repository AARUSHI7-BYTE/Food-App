import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="px-6 py-10">

      <section className="text-center py-10">
        <h1 className="text-4xl font-bold mb-4">Welcome to Food App</h1>
        <p className="text-gray-600 mb-6 max-w-lg mx-auto">
          Order delicious food prepared by professional chefs near you.  
          Fast delivery • Best quality • Fresh ingredients.
        </p>

        <div className="flex justify-center gap-4 mt-6">
          <Link 
            to="/login" 
            className="bg-amber-500 text-white px-6 py-2 rounded-md hover:bg-amber-600"
          >
            Login
          </Link>

          <Link 
            to="/signup" 
            className="bg-gray-900 text-white px-6 py-2 rounded-md hover:bg-gray-800"
          >
            Signup
          </Link>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold mb-4">Popular Categories</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-amber-100 py-6 rounded-xl text-center font-medium">
            🍕 Pizza
          </div>
          <div className="bg-amber-100 py-6 rounded-xl text-center font-medium">
            🍔 Burgers
          </div>
          <div className="bg-amber-100 py-6 rounded-xl text-center font-medium">
            🍝 Pasta
          </div>
          <div className="bg-amber-100 py-6 rounded-xl text-center font-medium">
            🍰 Desserts
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
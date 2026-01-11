import { useEffect, useState } from "react";
import { Db } from "../Firebase/Firebaseconfig";
import { ref, onValue } from "firebase/database";

function CustomerDashboard() {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    const foodRef = ref(Db, "foods");

    onValue(foodRef, (snapshot) => {
      const data = snapshot.val();
      if (!data) {
        setFoods([]);
        return;
      }

      let temp = Object.keys(data).map((id) => ({
        id,
        ...data[id],
      }));

      setFoods(temp);
    });
  }, []);


const [cart, setCart] = useState(() => {
  return JSON.parse(localStorage.getItem("cart")) || [];
});
  
  const addToCart = (item) => {
    const updatedCart = [...cart, item];
    setCart(updatedCart);

    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  return (
    <div className="px-6 py-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Customer Dashboard</h1>

        <div className="bg-gray-100 px-4 py-2 rounded-md">
          🛒 Cart: <span className="font-semibold">{cart.length}</span>
        </div>
      </div>

      {/* Food List */}
      <h2 className="text-xl font-semibold mb-4">Available Foods</h2>

      {foods.length === 0 ? (
        <p className="text-gray-500">No food items available.</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">

          {foods.map((item) => (
            <div
              key={item.id}
              className="bg-white shadow rounded-lg p-4 border border-gray-200"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-40 object-cover rounded-md mb-3"
              />

              <h3 className="text-lg font-semibold">{item.name}</h3>
              <p className="text-gray-600 text-sm">{item.description}</p>

              <div className="flex justify-between items-center mt-3">
                <span className="text-amber-600 font-semibold">
                  ₹{item.price}
                </span>

                <button
                  onClick={() => addToCart(item)}
                  className="bg-amber-500 text-white px-3 py-1 rounded hover:bg-amber-600"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}

        </div>
      )}
    </div>
  );
}

export default CustomerDashboard;
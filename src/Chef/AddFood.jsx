import { useState } from "react";
import { Db } from "../Firebase/Firebaseconfig";
import { ref, push } from "firebase/database";

function AddFood() {
  const [foodName, setFoodName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  const handleAddFood = (e) => {
    e.preventDefault();

    const foodRef = ref(Db, "foods");

    const newFood = {
      foodName,
      price,
      image,
      createdAt: new Date().toISOString(),
    };

    push(foodRef, newFood)
      .then(() => {
        alert("Food Added Successfully!");
        setFoodName("");
        setPrice("");
        setImage("");
      })
      .catch((err) => alert(err.message));
  };

  return (
    <div className="flex justify-center mt-20">
      <form
        onSubmit={handleAddFood}
        className="bg-white p-6 rounded-xl shadow-md w-96"
      >
        <h2 className="text-xl font-semibold text-center mb-4">Add New Food</h2>

        <input
          type="text"
          placeholder="Food Name"
          className="border p-2 w-full rounded mb-3"
          value={foodName}
          onChange={(e) => setFoodName(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Price"
          className="border p-2 w-full rounded mb-3"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Image URL"
          className="border p-2 w-full rounded mb-3"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          required
        />

        <button className="bg-amber-500 text-white py-2 rounded w-full hover:bg-amber-600">
          Add Food
        </button>
      </form>
    </div>
  );
}

export default AddFood;
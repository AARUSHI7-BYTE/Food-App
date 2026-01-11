import { signInWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../../Firebase/Firebaseconfig";

const Login = () => {
  const [Email, SetEmail] = useState("");
  const [Password, SetPassword] = useState("");
  const navigate = useNavigate();

  const handlelogin = async (e) => {
    e.preventDefault();

    if (!Email || !Password) {
      return alert("Enter email/password");
    }

    try {
      await signInWithEmailAndPassword(auth, Email, Password);
      alert("Login successful");
      navigate("/chefdashboard"); // ✅ FIXED
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-400">
      <form
        onSubmit={handlelogin}
        className="rounded shadow-md w-80 flex flex-col gap-4 bg-white p-6"
      >
        <h2 className="text-2xl font-bold text-center">Login</h2>

        <input
          type="email"
          placeholder="Enter email"
          value={Email}
          onChange={(e) => SetEmail(e.target.value)}
          className="border p-2 rounded"
        />

        <input
          type="password"
          placeholder="Enter password"
          value={Password}
          onChange={(e) => SetPassword(e.target.value)}
          className="border p-2 rounded"
        />

        <button type="submit" className="bg-green-300 p-2 rounded">
          Submit
        </button>
      </form>
    </div>
  );
};

export default Login;
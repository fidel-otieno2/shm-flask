import { useState } from "react";
import axios from "axios";

function Screen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    // Dummy signup without authentication
    setTimeout(() => {
      setSuccess("Signup successful! You can now login.");
      setLoading(false);
    }, 1000);
  };

  return (
    <div className=" w-screen h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSignup}
        className="w-[80%] md:w-[40%] rounded-md shadow-md flex flex-col gap-y-4 p-6 bg-white"
      >
        <div className=" flex justify-center">
          <span className=" text-4xl font-semibold text-violet-800">Sign Up</span>
        </div>
        <div className=" flex flex-col">
          <label>Email</label>
          <input
            type="email"
            required={true}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          />
        </div>
        <div className=" flex flex-col">
          <label>Password</label>
          <input
            type="password"
            required={true}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          />
        </div>
        {error && (
          <div className="text-red-600 font-semibold text-center">{error}</div>
        )}
        {success && (
          <div className="text-green-600 font-semibold text-center">{success}</div>
        )}
        <div className=" w-full flex justify-center mt-4">
          <button
            type="submit"
            disabled={loading}
            className=" rounded-md text-white bg-violet-800 hover:opacity-50 cursor-pointer py-2 px-4"
          >
            {loading ? "Signing up..." : "Sign Up"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default Screen;

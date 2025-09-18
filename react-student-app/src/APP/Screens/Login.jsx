import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Screen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    // Dummy login without authentication
    setTimeout(() => {
      // alert("Login successful!");
      setLoading(false);
      navigate("/student");
    }, 1000);
  };

  return (
    <div className=" w-screen h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="w-[80%] md:w-[40%] rounded-md shadow-md flex flex-col gap-y-4 p-6 bg-white"
      >
        <div className=" flex justify-center">
          <span className=" text-4xl font-semibold text-violet-800">Login</span>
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
        <div className=" w-full flex justify-center mt-4">
          <button
            type="submit"
            disabled={loading}
            className=" rounded-md text-white bg-violet-800 hover:opacity-50 cursor-pointer py-2 px-4"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default Screen;

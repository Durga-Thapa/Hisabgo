import { useState } from "react";
import { api } from "../api/api";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = async () => {
    try {
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);

      navigate("/dashboard");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 px-4">
      <div className="bg-gray-900 p-8 rounded-2xl w-full max-w-md">
        <h1 className="text-3xl font-bold text-white mb-6">Welcome Back</h1>
        <input
          type="email"
          placeholder="Email"
          className="w-full bg-gray-800 p-3 rounded-xl mb-4 text-white"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full bg-gray-800 p-3 rounded-xl mb-4 text-white"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={loginUser}
          className="w-full bg-indigo-500 hover:bg-indigo-600 text-white p-3 rounded-xl"
        >
          Sign In
        </button>
      </div>
    </div>
  );
}

export default Login;

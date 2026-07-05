import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  return (
    <div className="flex justify-between items-center px-8 py-5 border-b border-gray-800">
      <h1 className="text-2xl font-bold text-white">HisabGo</h1>

      <button
        onClick={() => navigate("/login")}
        className="bg-indigo-500 hover:bg-indigo-600 text-white px-5 py-2 rounded-xl"
      >
        Sign In
      </button>
    </div>
  );
}

export default Navbar;

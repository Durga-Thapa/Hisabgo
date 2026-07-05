import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-screen bg-black text-white overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.2),transparent_60%)]"></div>

      <Navbar />

      {/* Hero Section */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 min-h-[80vh]">
        {/* Badge */}
        <div className="flex items-center gap-2 bg-white text-indigo-600 px-4 py-1.5 rounded-full text-xs font-semibold shadow-md mb-6">
          <span>⌂</span>
          <span>Personal Finance</span>
        </div>

        {/* Heading */}
        <h1 className="text-3xl md:text-3xl font-bold leading-tight max-w-3xl">
          Your money.
          <span className="text-indigo-500"> Always clear.</span>
        </h1>

        {/* Description */}
        <p className="mt-5 text-gray-400 text-sm md:text-lg max-w-2xl leading-relaxed">
          HisabGo is the simplest app to track your income and spending — know
          exactly where your money goes every month.
        </p>

        <p className="mt-3 text-gray-500 text-xs md:text-sm">
          First month completely free · No credit card · Very affordable after
          that
        </p>

        {/* CTA */}
        <div className="flex flex-col md:flex-row items-center gap-4 mt-8">
          <button
            onClick={() => navigate("/login")}
            className="bg-indigo-500 hover:bg-indigo-600 transition-all px-6 py-3 rounded-2xl text-base font-semibold shadow-lg"
          >
            → Sign In
          </button>

          <div className="flex items-center gap-2 text-gray-300 text-sm">
            <span className="text-green-400">✔</span>
            <span>Full access for 1 month · No card needed</span>
          </div>
        </div>

        {/* Trusted Users */}
        <div className="flex items-center gap-4 mt-10">
          <div className="flex -space-x-2">
            {["SK", "RT", "BL", "SM", "PK"].map((item, i) => (
              <div
                key={i}
                className="w-8 h-8 rounded-full bg-indigo-500 border-2 border-black flex items-center justify-center text-[10px] font-bold"
              >
                {item}
              </div>
            ))}
          </div>

          <p className="text-gray-300 text-sm">
            Trusted by{" "}
            <span className="font-bold text-white">100+ people in Nepal</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Landing;

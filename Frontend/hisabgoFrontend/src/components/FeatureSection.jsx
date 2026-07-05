function FeaturesSection() {
  return (
    <section className="bg-[#050816] text-white px-3 py-8">
      {/* Heading */}
      <div className="text-center mb-6">
        <p className="uppercase tracking-[2px] text-gray-400 text-[10px] font-semibold">
          What's Inside
        </p>

        <h1 className="text-lg md:text-xl font-bold mt-2">
          Everything you need
        </h1>
      </div>

      {/* Cards */}
      <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-6">
        {/* Left Card */}
        <div className="bg-[#111827]/90 border border-gray-800 rounded-xl p-4 hover:border-indigo-500 transition-all duration-300">
          {/* Top */}
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-sm">
              🏠
            </div>

            <div className="bg-[#EDE9FE] text-indigo-600 px-2 py-1 rounded-full font-semibold text-[10px]">
              Personal Finance
            </div>
          </div>

          {/* Content */}
          <h2 className="text-lg font-bold leading-snug mb-3">
            Know where your money goes
          </h2>

          <p className="text-gray-400 text-xs leading-relaxed mb-4">
            Track salary, expenses, food, rent, and savings in one place.
          </p>

          {/* Features */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-green-400 text-xs">✔</span>
              <p className="text-xs">Monthly budget overview</p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-green-400 text-xs">✔</span>
              <p className="text-xs">Daily expense log</p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-green-400 text-xs">✔</span>
              <p className="text-xs">Income vs spending</p>
            </div>
          </div>
        </div>

        {/* Right Card */}
        <div className="bg-[#111827]/90 border border-gray-800 rounded-xl p-4 hover:border-green-500 transition-all duration-300">
          {/* Top */}
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-[#ECFDF5] text-green-600 flex items-center justify-center text-sm">
              📊
            </div>

            <div className="bg-[#DCFCE7] text-green-700 px-2 py-1 rounded-full font-semibold text-[10px]">
              Reports & Insights
            </div>
          </div>

          {/* Content */}
          <h2 className="text-lg font-bold leading-snug mb-3">
            See your financial health
          </h2>

          <p className="text-gray-400 text-xs leading-relaxed mb-4">
            Visual charts show savings and spending trends clearly.
          </p>

          {/* Features */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-green-400 text-xs">✔</span>
              <p className="text-xs">Savings rate tracker</p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-green-400 text-xs">✔</span>
              <p className="text-xs">Spending breakdown</p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-green-400 text-xs">✔</span>
              <p className="text-xs">Exportable reports</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;

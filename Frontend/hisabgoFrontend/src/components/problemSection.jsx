function ProblemSection() {
  return (
    <section className="bg-[#050816] border-y border-[#1a2235] py-8 px-2 text-white">
      <div className="max-w-5xl mx-auto text-center">
        
        {/* Small Heading */}
        <p className="uppercase tracking-[4px] text-[#7C86A5] text-sm font-semibold mb-8">
          The Problem
        </p>

        {/* Main Heading */}
        <h1 className="text-xl md:text-3xl font-extrabold whitespace-nowrap text-center">
          Most people don't know where their money went.
        </h1>

        {/* Paragraph */}
        <p className="text-[#8B95B3] text-lg md:text-xl leading-relaxed max-w-4xl mx-auto mt-5">
          Notebooks get lost. Spreadsheets are complicated. Accounting apps are
          built for chartered accountants. You just want one simple answer:{" "}
          <span className="text-white font-semibold">
            do I have enough money left this month?
          </span>
        </p>

        {/* Button */}
        <div className="mt-5">
          <button className="bg-[#6D5EF9] hover:bg-[#7C6CFF] transition-all duration-300 px-10 py-5 rounded-2xl text-lg font-semibold inline-flex items-center gap-3 shadow-lg shadow-indigo-500/20">
            <span className="text-2xl">→</span>
            HisabGo gives you that answer in real time
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProblemSection;
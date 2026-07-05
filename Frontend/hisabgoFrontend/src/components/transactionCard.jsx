function TransactionCard({ transaction }) {
  return (
    <div className="bg-gray-900 p-4 rounded-xl flex justify-between items-center">
      <div>
        <h3 className="font-semibold text-white">
          {transaction.category}
        </h3>

        <p className="text-sm text-gray-400">
          {transaction.type}
        </p>
      </div>

      <h2
        className={`text-lg font-bold ${
          transaction.type === "income"
            ? "text-green-400"
            : "text-red-400"
        }`}
      >
        Rs. {transaction.amount}
      </h2>
    </div>
  );
}

export default TransactionCard;
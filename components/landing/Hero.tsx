export default function Hero() {
  return (
    <section className="py-24 text-center">
      <h1 className="text-5xl font-bold">
        Manage Household Expenses
        <span className="text-green-600">
          {" "}The Smart Way
        </span>
      </h1>

      <p className="mt-6 text-lg text-gray-600">
        Simply type what you spent and
        GharKharch records it automatically.
      </p>

      <div className="mt-8">
        <button className="bg-green-600 text-white px-6 py-3 rounded-xl">
          Start Tracking
        </button>
      </div>

      <div className="mt-12 bg-gray-100 p-6 rounded-xl max-w-xl mx-auto">
        <p>
          Spent ₹850 on groceries
        </p>

        <p className="mt-3 text-green-600">
          ✓ Recorded under Groceries
        </p>
      </div>
    </section>
  );
}
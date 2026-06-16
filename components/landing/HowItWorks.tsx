export default function HowItWorks() {
  return (
    <section className="py-20 bg-gray-50">
      <h2 className="text-4xl font-bold text-center">
        How It Works
      </h2>

      <div className="max-w-4xl mx-auto mt-12 grid md:grid-cols-3 gap-8">

        <div>
          <h3 className="font-bold">
            Step 1
          </h3>

          <p>
            Type your expense.
          </p>
        </div>

        <div>
          <h3 className="font-bold">
            Step 2
          </h3>

          <p>
            GharKharch categorizes it.
          </p>
        </div>

        <div>
          <h3 className="font-bold">
            Step 3
          </h3>

          <p>
            View charts and reports.
          </p>
        </div>

      </div>
    </section>
  );
}
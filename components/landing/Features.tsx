import {
  PieChart,
  Mic,
  Wallet,
} from "lucide-react";

export default function Features() {
  return (
    <section className="py-20">
      <h2 className="text-4xl font-bold text-center">
        Features
      </h2>

      <div className="grid md:grid-cols-3 gap-8 mt-12">

        <div className="border p-6 rounded-xl">
          <Wallet />
          <h3 className="font-bold mt-4">
            Expense Tracking
          </h3>
          <p>
            Track daily household expenses.
          </p>
        </div>

        <div className="border p-6 rounded-xl">
          <PieChart />
          <h3 className="font-bold mt-4">
            Smart Charts
          </h3>
          <p>
            Visualize spending using pie charts.
          </p>
        </div>

        <div className="border p-6 rounded-xl">
          <Mic />
          <h3 className="font-bold mt-4">
            Voice Input
          </h3>
          <p>
            Coming soon in future updates.
          </p>
        </div>

      </div>
    </section>
  );
}
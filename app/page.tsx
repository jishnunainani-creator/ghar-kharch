import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import HowItWorks from "@/components/landing/HowItWorks";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      {/*Hero Section */}
      <section
  className="
  flex
  flex-col
  items-center
  justify-center
  text-center
  py-24
  px-6
  "
>
  <h1
    className="
    text-5xl
    md:text-7xl
    font-bold
    leading-tight
    "
  >
    Manage Your
    <br />

    <span className="text-green-600">
      GharKharch
    </span>
  </h1>

  <p
    className="
    mt-6
    text-lg
    md:text-xl
    text-gray-600
    max-w-2xl
    "
  >
    Track expenses, set budgets,
    and know exactly how much
    you can safely spend every day.
  </p>

  <div
    className="
    mt-8
    flex
    gap-4
    flex-wrap
    justify-center
    "
  >
    <a
      href="/dashboard"
      className="
      bg-green-600
      text-white
      px-10
      py-4
      rounded-xl
      font-medium
      "
    >
      Dashboard
    </a>

    <a
      href="/add-expense"
      className="
      border
      px-8
      py-4
      rounded-xl
      font-lg
      "
    >
      Add Expense
    </a>
  </div>
</section>
{/* Features Section */}
<section className="max-w-6xl mx-auto px-6 py-16">

  <div className="grid md:grid-cols-3 gap-6">

    <div className="bg-white p-6 rounded-2xl shadow-sm">
      <h3 className="text-2xl mb-3">
        💰
      </h3>

      <h4 className="font-bold text-lg">
        Expense Tracking
      </h4>

      <p className="text-gray-500 mt-2">
        Record every rupee spent.
      </p>
    </div>

    <div className="bg-white p-6 rounded-2xl shadow-sm">
      <h3 className="text-2xl mb-3">
        📊
      </h3>

      <h4 className="font-bold text-lg">
        Smart Reports
      </h4>

      <p className="text-gray-500 mt-2">
        Visualize spending habits.
      </p>
    </div>

    <div className="bg-white p-6 rounded-2xl shadow-sm">
      <h3 className="text-2xl mb-3">
        🎯
      </h3>

      <h4 className="font-bold text-lg">
        Budget Planning
      </h4>

      <p className="text-gray-500 mt-2">
        Stay within your limits.
      </p>
    </div>

  </div>

</section>    
      <HowItWorks />
      <Footer />
    </>
  );
}
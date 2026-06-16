"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function BudgetPage() {
  const [budget, setBudget] = useState("");

  const saveBudget = async () => {
    const { error } = await supabase
      .from("budgets")
      .insert([
        {
          monthly_budget:
            Number(budget),
        },
      ]);

    if (error) {
      alert(error.message);
    } else {
      alert("Budget Saved");
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10">

      <h1 className="text-3xl font-bold mb-6">
        Set Monthly Budget
      </h1>

      <input
        type="number"
        placeholder="Enter Budget"
        className="border p-3 w-full mb-4"
        value={budget}
        onChange={(e) =>
          setBudget(e.target.value)
        }
      />

      <button
        onClick={saveBudget}
        className="bg-green-600 text-white p-3 rounded w-full"
      >
        Save Budget
      </button>

    </div>
  );
}
"use client";
import { supabase } from "@/lib/supabase";
import { useState } from "react";
import { categories } from "@/lib/categories";

export default function AddExpensePage() {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [note, setNote] = useState("");
    const saveExpense = async () => {
  
    const {
  data: { user },
} = await supabase.auth.getUser();

await supabase
  .from("expenses")
  .insert([
    {
      amount,
      category,
      note,
      user_id: user?.id,
    },
  ]);

  if (error) {
    alert(error.message);
  } else {
    alert("Expense Saved");

    setAmount("");
    setCategory("");
    setNote("");
  }
};
  return (
    <div className="max-w-lg mx-auto mt-10">

      <h1 className="text-3xl font-bold mb-6">
        Add Expense
      </h1>

      <input
        type="number"
        placeholder="Amount"
        className="border p-3 w-full mb-4"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <select
  className="border p-3 w-full mb-4 rounded-lg"
  value={category}
  onChange={(e) =>
    setCategory(e.target.value)
  }
>
  <option value="">
    Select Category
  </option>

  {categories.map((cat) => (
    <option
      key={cat.name}
      value={cat.name}
    >
      {cat.icon}{cat.name}
    </option>
  ))}
</select>

      <input
        type="text"
        placeholder="Note"
        className="border p-3 w-full mb-4"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      <button
  onClick={saveExpense}
  className="bg-green-600 text-white px-4 py-3 rounded w-full cursor-pointer"
>
  Save Expense
</button>

    </div>
  );
}
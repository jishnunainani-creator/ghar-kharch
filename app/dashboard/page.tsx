"use client";
import ExpensePieChart from "@/components/charts/ExpensePieChart";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

import { categories } from "@/lib/categories";



export default function DashboardPage() {
  const [expenses, setExpenses] = useState<any[]>([]);
  const [budget, setBudget] =useState(0);
  const [budgetInput, setBudgetInput] = useState("");
  const [editingExpense, setEditingExpense] =
  useState<any>(null);

  const [isModalOpen, setIsModalOpen] =
  useState(false);

  const editExpense = (
  expense: any
) => {
  setEditingExpense(expense);
};


  const saveBudget = async () => {
  const { error } = await supabase
    .from("budgets")
    .insert([
      {
        monthly_budget: Number(budgetInput),
      },
    ]);

  if (!error) {
    setBudget(Number(budgetInput));
    setBudgetInput("");
  }
};

  const fetchBudget = async () => {
  const { data } = await supabase
    .from("budgets")
    .select("*")
    .order("created_at", {
      ascending: false,
    })
    .limit(1)
    .single();

  if (data) {
    setBudget(
      data.monthly_budget
    );
  }
};

  

  const fetchExpenses = async () => {
    const { data, error } = await supabase
      .from("expenses")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setExpenses(data);
    }
  };
  const totalSpent = expenses.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );
  const categoryTotals = expenses.reduce(
  (acc, expense) => {
    acc[expense.category] =
      (acc[expense.category] || 0) +
      Number(expense.amount);

    return acc;
  },
  {} as Record<string, number>
);

const pieData = Object.entries(
  categoryTotals
  
).map(([name, value]) => ({
  name,
  value,
})

);
const categoryMap = Object.fromEntries(
  categories.map((c) => [c.name, c.icon])
);




const remaining = budget - totalSpent;

const percentageUsed = Math.min(
  (totalSpent / budget) * 100,
  100
);


{/* Hero Card */}
<div className="bg-gradient-to-r from-green-600 to-green-400 text-white rounded-2xl p-6 mb-6">

  <h2 className="text-xl">
    Good Evening 👋
  </h2>

  <h1 className="text-4xl font-bold mt-2">
    ₹{totalSpent}
  </h1>


  <p className="opacity-90">
    Total spending this month
  </p>

</div>
const deleteExpense = async (
  id: number
) => {
  const confirmed = window.confirm(
    "Delete this expense?"
  );

  if (!confirmed) return;

  const { error } =
    await supabase
      .from("expenses")
      .delete()
      .eq("id", id);

  if (!error) {
    fetchExpenses();
  }
};

useEffect(() => {
  const checkUser = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      window.location.href =
        "/login";
    }
  };

  checkUser();

  fetchExpenses();
  fetchBudget();
}, []);

{/* Update Function */}
const updateExpense = async () => {
  const { error } =
    await supabase
      .from("expenses")
      .update({
        amount: editingExpense.amount,
        note: editingExpense.note,
      })
      .eq("id", editingExpense.id);

  if (!error) {
    setIsModalOpen(false);
    setEditingExpense(null);
    fetchExpenses();
  }
};
return (
  <div className="max-w-6xl mx-auto px-6 py-6">
    {isModalOpen && editingExpense && (
  <div
    className="
    fixed
    inset-0
    bg-black/50
    flex
    items-center
    justify-center
    z-50
    "
  >
    <div
      className="
      bg-white
      rounded-3xl
      p-6
      w-full
      max-w-md
      shadow-xl
      "
    >

      <div className="mb-4">

      <h2 className="text-2xl font-bold">
      Edit Expense
      </h2>

      <p className="text-gray-500">
      Update your transaction details
      </p>

</div>
      <input
        type="number"
        value={editingExpense.amount}
        onChange={(e) =>
          setEditingExpense({
            ...editingExpense,
            amount: e.target.value,
          })
        }
        className="
        border
        p-3
        rounded-lg
        w-full
        mb-4
        "
      />

      <input
        type="text"
        value={editingExpense.note}
        onChange={(e) =>
          setEditingExpense({
            ...editingExpense,
            note: e.target.value,
          })
        }
        className="
        border
        p-3
        rounded-lg
        w-full
        mb-4
        "
      />

      <div className="flex gap-3">

        <button
          onClick={updateExpense}
          className="
          bg-green-600
          text-white
          px-4
          py-3
          rounded-lg
          flex-1
          "
        >
          Save
        </button>

        <button
          onClick={() => {
            setIsModalOpen(false);
            setEditingExpense(null);
          }}
          className="
          bg-gray-200
          px-4
          py-3
          rounded-lg
          flex-1
          "
        >
          Cancel
        </button>

      </div>

    </div>
  </div>
)}
    {/* Set Budget Card */}
    {budget === 0 && (
  <div className="bg-white shadow-md rounded-3xl p-6 mb-6">

    <h2 className="text-xl font-bold mb-4">
      Set Monthly Budget
    </h2>

    <input
      type="number"
      placeholder="₹15000"
      value={budgetInput}
      onChange={(e) =>
        setBudgetInput(e.target.value)
      }
      className="border p-3 rounded-lg w-full mb-4"
    />

    <button
      onClick={saveBudget}
      className="bg-green-600 text-white px-4 py-3 rounded-lg w-full"
    >
      Save Budget
    </button>

  </div>
)}

    <div className="mb-6">
  <h1 className="text-3xl font-bold">
    Dashboard
  </h1>

  <p className="text-gray-500">
    Track your household expenses
  </p>
</div>

    {/* Hero Card */}
    <div className="bg-gradient-to-r from-green-600 to-green-400 text-white rounded-3xl p-8 mb-6 shadow-lg">

  <p className="text-sm opacity-90">
    Welcome Back 👋
  </p>

  <h2 className="text-5xl font-bold mt-3">
    ₹{totalSpent}
  </h2>

  <p className="mt-1">
    Total Spending This Month
  </p>

</div>
{/* Budget Progress Card */}

{budget > 0 && (
  <div className="bg-white rounded-3xl p-6 shadow-md mb-6">

    <div className="flex justify-between mb-3">
      <span>Monthly Budget</span>
      <span>₹{budget}</span>
    </div>

    <div className="w-full bg-gray-200 rounded-full h-4">
      <div
        className="bg-green-600 h-4 rounded-full"
        style={{
          width: `${percentageUsed}%`,
        }}
      />
    </div>

    <div className="flex justify-between mt-3">
      <span>
        Spent ₹{totalSpent}
      </span>

      <span>
        Remaining ₹{remaining}
      </span>
    </div>

  </div>
)}






    {/* Summary Cards */}

    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">

      <div className="bg-white shadow-md rounded-2xl p-5">

  <h3 className="text-gray-500">
    Total Spent
  </h3>

  <p className="text-2xl font-bold mt-2">
    ₹{totalSpent}
  </p>

</div>

      <div className="border p-4 rounded-lg">
        <h3>Total Entries</h3>
        <p className="text-2xl font-bold">
          {expenses.length}
        </p>
      </div>

      <div className="border p-4 rounded-lg">
        <h3>Categories</h3>
        
        <p className="text-2xl font-bold">
          {
            new Set(
              expenses.map(
                (e) => e.category
              )
            ).size
          }
        </p>
      </div>

    </div>

    {/* Expense List */}
<h2 className="text-2xl font-bold mb-4">
  Recent Expenses
</h2>
 <div className="space-y-3">
  {expenses.map((expense) => (
    <div
      key={expense.id}
      className="
      bg-white
      rounded-2xl
      shadow-sm
      p-4
      flex
      justify-between
      items-center
      "
    >
      <div>
        <h3 className="font-semibold text-lg">
  {categoryMap[expense.category]}{" "}
  {expense.category}
</h3>

        <p className="text-sm text-gray-500 max-w-xs break-words">
          {expense.note}
        </p>
      </div>

      <div className="text-right">

  <p className="text-xl font-bold">
    ₹{expense.amount}
  </p>

  <div className="flex gap-2 mt-2">

    <button
      onClick={() => {
  setEditingExpense(expense);
  setIsModalOpen(true);
}}
      className="
      bg-blue-500
      text-white
      px-3
      py-1
      rounded-lg
      text-sm
      "
    >
      Edit
    </button>

    <button
      onClick={() =>
        deleteExpense(expense.id)
      }
      className="
      bg-red-500
      text-white
      px-3
      py-1
      rounded-lg
      text-sm
      "
    >
      Delete
    </button>

  </div>

</div>
    </div>
  ))}
</div>
<div className="mb-8">
  <ExpensePieChart
    data={pieData}
  />
</div>
<a
  href="/add-expense"
  className="
  fixed
  bottom-6
  right-6
  w-16
  h-16
  rounded-full
  bg-green-600
  text-white
  flex
  items-center
  justify-center
  text-3xl
  shadow-xl
  "
>
  +
</a>
  </div>
 
  
);

}
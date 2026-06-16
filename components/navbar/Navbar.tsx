"use client";

const handleLogout = async () => {
  await supabase.auth.signOut();
  window.location.href = "/";
};

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
export default function Navbar() {
  {/* Auth State */}
  const [user, setUser] = useState<any>(null);

useEffect(() => {
  supabase.auth.getUser().then(({ data }) => {
    setUser(data.user);
  });

  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange(
    (_event, session) => {
      setUser(session?.user ?? null);
    }
  );

  return () => subscription.unsubscribe();
}, []);
  return (
    <nav className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <Link
          href="/"
          className="text-2xl font-bold text-green-600"
        >
          🏠 GharKharch
        </Link>

        <div className="flex gap-6">

          <Link href="/">
            Home
          </Link>

          <Link href="/dashboard">
            Dashboard
          </Link>

          <Link href="/add-expense">
            Add Expense
          </Link>
          
          {user ? (
    <button
      onClick={handleLogout}
      className="
      bg-red-500
      text-white
      px-4
      py-2
      rounded-lg
      "
    >
      Logout
    </button>
  ) : (
    <Link
      href="/login"
      className="
      bg-green-600
      text-white
      px-4
      py-2
      rounded-lg
      "
    >
      Login
    </Link>
  )}
        </div>
        {/* User Email Show */}
{user && (
  <span className="text-sm text-gray-500">
    {user.email}
  </span>
)}
      </div>
    </nav>
  );
}
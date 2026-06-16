"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");

  const handleLogin = async () => {
    console.log("Login Started");

    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
      });

      console.log("Response:", error);

      if (error) {
        alert(error.message);
      } else {
        alert("Check your email.");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20">
      <h1 className="text-3xl font-bold mb-6">
        Login
      </h1>

      <input
        type="email"
        placeholder="Email"
        className="border p-3 w-full"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button
        type="button"
        onClick={handleLogin}
        style={{cursor:"pointer"}}
        className="bg-green-600 text-white px-4 py-3 mt-4 rounded w-full cursor-pointer"
      >
        Send Magic Link
      </button>
    </div>
  );
}
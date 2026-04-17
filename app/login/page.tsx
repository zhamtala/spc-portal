"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { users } from "@/lib/mockUsers";

export default function LoginPage() {

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {

    const user = users.find(
        (u) => u.email === email && u.password === password
    );

    if (!user) {
        alert("Invalid email or password");
        return;
    }

    if (user.access === 0) {
        alert("Your account has not been approved yet.");
        return;
    }

    localStorage.setItem("spcUser", JSON.stringify(user));

    if (user.role === "admin") router.push("/admin");
    if (user.role === "student") router.push("/dashboards/student");
    if (user.role === "personnel") router.push("/dashboards/personnel");

    };

  return (
    <main className="min-h-screen bg-gray-50">

      <Navbar />

      <div className="flex justify-center items-center mt-24">

        <div className="bg-white p-8 rounded-2xl shadow-lg w-96">

          <h2 className="text-2xl font-bold text-(--spc-green) mb-6">
            Login
          </h2>

          <input
            type="email"
            placeholder="Email"
            className="border p-2 w-full mb-4 rounded"
            onChange={(e)=>setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="border p-2 w-full mb-6 rounded"
            onChange={(e)=>setPassword(e.target.value)}
          />

          <button
            onClick={handleLogin}
            className="bg-(--spc-green) text-white w-full py-2 rounded"
          >
            Login
          </button>

        </div>

      </div>

    </main>
  );
}
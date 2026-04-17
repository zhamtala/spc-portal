"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { addUser } from "@/lib/mockUsers";

export default function RegisterPage() {

  const router = useRouter()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState("student")
  const [studentId, setStudentId] = useState("")

  const handleRegister = () => {

    if (!name || !email || !password) {
      alert("Please fill all required fields")
      return
    }

    if (role === "parent" && !studentId) {
      alert("Parent must enter Student ID")
      return
    }

    addUser({
      name,
      email,
      password,
      role: role as any,
      studentId,
      access: 0
    })

    alert("Account created. Wait for admin approval.")

    router.push("/login")
  }

  return (

    <main className="min-h-screen bg-gray-50">

      <Navbar />

      <div className="flex justify-center mt-16">

        <div className="bg-white p-8 rounded-2xl shadow-lg w-105">

          <h2 className="text-2xl font-bold text-(--spc-green) mb-6">
            Register
          </h2>

          <input
            type="text"
            placeholder="Full Name"
            className="border p-2 w-full mb-4 rounded"
            onChange={(e)=>setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            className="border p-2 w-full mb-4 rounded"
            onChange={(e)=>setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="border p-2 w-full mb-4 rounded"
            onChange={(e)=>setPassword(e.target.value)}
          />

          <select
            className="border p-2 w-full mb-4 rounded"
            onChange={(e)=>setRole(e.target.value)}
          >

            <option value="student">Student</option>
            <option value="parent">Parent</option>
            <option value="personnel">Personnel</option>

          </select>

          {role === "parent" && (

            <input
              type="text"
              placeholder="Child Student ID"
              className="border p-2 w-full mb-4 rounded"
              onChange={(e)=>setStudentId(e.target.value)}
            />

          )}

          <button
            onClick={handleRegister}
            className="bg-(--spc-green) text-white w-full py-2 rounded"
          >
            Register
          </button>

        </div>

      </div>

    </main>
  );
}
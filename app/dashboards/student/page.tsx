"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import Navbar from "@/components/Navbar"

export default function StudentDashboard() {

  const router = useRouter()

  useEffect(() => {

    const user = JSON.parse(localStorage.getItem("spcUser") || "null")

    if (!user || user.role !== "student") {
      router.push("/login")
    }

  }, [])

  return (

    <main className="min-h-screen">

      <Navbar />

      <div className="p-10">

        <h1 className="text-3xl font-bold text-(--spc-green)">
          Student Dashboard
        </h1>

        <p className="mt-4 text-gray-600">
          Welcome to the SPC Student Portal.
        </p>

      </div>

    </main>
  )
}
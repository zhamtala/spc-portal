"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import Navbar from "@/components/Navbar"

export default function PersonnelDashboard() {

  const router = useRouter()

  useEffect(() => {

    const user = JSON.parse(localStorage.getItem("spcUser") || "null")

    if (!user || user.role !== "personnel") {
      router.push("/login")
    }

  }, [])

  return (

    <main className="min-h-screen">

      <Navbar />

      <div className="p-10">

        <h1 className="text-3xl font-bold text-(--spc-green)">
          Personnel Dashboard
        </h1>

        <p className="mt-4 text-gray-600">
          Respond to student inquiries and manage announcements.
        </p>

      </div>

    </main>
  )
}
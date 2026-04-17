"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Navbar from "@/components/Navbar"
import { users, User } from "@/lib/mockUsers"

export default function AdminDashboard() {
  const router = useRouter()
  const [userList, setUserList] = useState<User[]>(users)

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("spcUser") || "null")
    if (!user || user.role !== "admin") {
      router.push("/login")
    }
  }, [])

  const approveUser = (email: string) => {
    const updated = userList.map(u =>
      u.email === email ? { ...u, access: 1 as 1 } : u
    )
    setUserList(updated)
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="p-10 max-w-6xl mx-auto">
        {/* Dashboard Header */}
        <h1 className="text-3xl font-bold text-(--spc-green) mb-8">
          Admin Dashboard
        </h1>

        {/* Quick Links to Admin Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <Link
            href="/admin/news"
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition flex flex-col justify-between"
          >
            <h2 className="text-(--spc-green) font-bold text-xl mb-2">News & Updates</h2>
            <p className="text-gray-600">Add, edit, or delete news posts.</p>
          </Link>

          <Link
            href="/admin/users"
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition flex flex-col justify-between"
          >
            <h2 className="text-(--spc-green) font-bold text-xl mb-2">Users</h2>
            <p className="text-gray-600">Manage students, personnel, and parents.</p>
          </Link>

          <Link
            href="/admin/forum"
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition flex flex-col justify-between"
          >
            <h2 className="text-(--spc-green) font-bold text-xl mb-2">Forum</h2>
            <p className="text-gray-600">Moderate forum posts and replies.</p>
          </Link>
        </div>

        {/* User Approvals Section */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">User Approvals</h2>

          <div className="bg-white rounded-xl shadow p-4">
            {userList.map((u, i) => (
              <div
                key={i}
                className="flex justify-between items-center border-b py-3"
              >
                <div>
                  <p className="font-semibold">{u.name}</p>
                  <p className="text-sm text-gray-500">{u.role}</p>
                </div>

                <div>
                  {u.access === 1 ? (
                    <span className="text-green-600 font-semibold">Approved</span>
                  ) : (
                    <button
                      onClick={() => approveUser(u.email)}
                      className="bg-(--spc-gold) px-4 py-1 rounded"
                    >
                      Approve
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
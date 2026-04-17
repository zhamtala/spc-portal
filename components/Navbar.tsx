"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export default function Navbar() {

  const router = useRouter()

  const [user, setUser] = useState<any>(null)

  useEffect(() => {

    const storedUser = localStorage.getItem("spcUser")

    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }

  }, [])

  const handleLogout = () => {

    localStorage.removeItem("spcUser")

    router.push("/login")

  }

  return (

    <nav className="bg-(--spc-green) text-white p-4 flex justify-between items-center">

      <h1 className="text-xl font-bold">
        SPC Portal
      </h1>

      <div className="flex gap-6 items-center">

        <a href="/" className="hover:text-(--spc-gold)">
          Home
        </a>

        <a href="/forum" className="hover:text-(--spc-gold)">
          Forum
        </a>

        {!user && (
          <>
            <a href="/login" className="hover:text-(--spc-gold)">
              Login
            </a>

            <a href="/register" className="hover:text-(--spc-gold)">
              Register
            </a>
          </>
        )}

        {user && (
          <button
            onClick={handleLogout}
            className="bg-(--spc-gold) px-3 py-1 rounded text-black"
          >
            Logout
          </button>
        )}

      </div>

    </nav>
  )
}
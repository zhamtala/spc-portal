"use client"

import Navbar from "@/components/Navbar"
import Link from "next/link"
import { getNews, NewsItem } from "@/lib/mockNews"
import { useEffect, useState } from "react"
import { motion } from "framer-motion"

export default function Home() {
  const [news, setNews] = useState<NewsItem[]>([])

  useEffect(() => {
    setNews(getNews().slice(0, 3))
  }, [])

  return (
    <main className="min-h-screen bg-gray-50">

      <Navbar />

      {/* HERO WITH IMAGE + GRADIENT */}
      <section className="relative h-[70vh] flex items-center justify-center text-center text-white overflow-hidden">

        {/* BACKGROUND IMAGE */}
        <img
          src="/spc-campus.jpg" // 👉 put image in /public
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* GRADIENT OVERLAY */}
        <div className="absolute inset-0 bg-linear-to-b from-black/60 to-black/80" />

        {/* LOGO WATERMARK */}
        <img
          src="/spc-campus.png" // 👉 put logo in /public
          className="absolute opacity-5 w-125 max-w-[80%]"
        />

        {/* HERO CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 px-6"
        >
          <h1 className="text-5xl font-bold mb-4">
            San Pablo Colleges Portal
          </h1>

          <p className="max-w-2xl mx-auto text-lg text-gray-200">
            Access school updates, services, and community platforms
            in one centralized system.
          </p>
        </motion.div>

      </section>

      {/* NEWS SECTION */}
      <section className="max-w-6xl mx-auto px-6 mt-16">

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-(--spc-green)">
            Latest News
          </h2>

          <Link href="/news" className="text-(--spc-green) text-sm font-semibold hover:underline">
            View All →
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {news.map(item => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Link href={`/news/${item.id}`}>
                <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition overflow-hidden cursor-pointer">

                  {item.image && (
                    <img src={item.image} className="w-full h-44 object-cover" />
                  )}

                  <div className="p-5">
                    <p className="text-(--spc-gold) text-xs font-semibold mb-1">
                      {item.category}
                    </p>

                    <h3 className="font-semibold text-lg mb-2">
                      {item.title}
                    </h3>

                    <p className="text-gray-600 text-sm line-clamp-3">
                      {item.content}
                    </p>
                  </div>

                </div>
              </Link>
            </motion.div>
          ))}
        </div>

      </section>

      {/* SERVICES / DEPARTMENTS */}
      <section className="max-w-6xl mx-auto px-6 mt-20">

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-2xl font-bold text-(--spc-green) mb-8 text-center"
        >
          Services & Departments
        </motion.h2>

        <div className="grid md:grid-cols-4 gap-6">

          {[
            { title: "Student Portal", desc: "Grades, schedules, records" },
            { title: "Enrollment", desc: "Register and manage subjects" },
            { title: "Forum", desc: "Community discussions" },
            { title: "Announcements", desc: "Official school updates" },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition text-center"
            >
              <h3 className="font-semibold text-lg mb-2 text-(--spc-green)">
                {item.title}
              </h3>

              <p className="text-gray-600 text-sm">
                {item.desc}
              </p>
            </motion.div>
          ))}

        </div>
      </section>

      {/* ABOUT */}
      <section className="max-w-6xl mx-auto px-6 mt-20 pb-20">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-sm p-10 grid md:grid-cols-2 gap-10 items-center"
        >
          <div>
            <h2 className="text-3xl font-bold text-(--spc-green) mb-4">
              About SPC
            </h2>

            <p className="text-gray-600 mb-4">
              San Pablo Colleges is committed to delivering quality education
              and developing globally competitive graduates.
            </p>

            <Link
              href="/news"
              className="inline-block bg-(--spc-green) text-white px-6 py-3 rounded-xl hover:opacity-90"
            >
              Learn More
            </Link>
          </div>

          <div className="bg-gray-100 rounded-xl h-64 flex items-center justify-center text-gray-400">
            Campus Preview
          </div>

        </motion.div>

      </section>

    </main>
  )
}
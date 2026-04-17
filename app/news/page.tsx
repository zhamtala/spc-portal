"use client"

import { useEffect, useState } from "react"
import Navbar from "@/components/Navbar"
import { getNews, NewsItem } from "@/lib/mockNews"
import Link from "next/link"

export default function NewsPage() {
  const [news, setNews] = useState<NewsItem[]>([])
  const [selectedCategory, setSelectedCategory] = useState("All")

  useEffect(() => {
    setNews(getNews())
  }, [])

  const categories = ["All", "Enrollment", "Events", "Announcements", "General"]

  const filteredNews =
    selectedCategory === "All"
      ? news
      : news.filter(n => n.category === selectedCategory)

  if (!news.length) {
    return (
      <main className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="p-10 text-center">
          <h2 className="text-xl font-bold text-(--spc-green)">
            No News Available
          </h2>
        </div>
      </main>
    )
  }

  const featured = filteredNews[0]
  const others = filteredNews.slice(1)

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-6xl mx-auto p-10">

        {/* TITLE */}
        <h1 className="text-3xl font-bold text-(--spc-green) mb-6">
          News & Updates
        </h1>

        {/* CATEGORY FILTER */}
        <div className="flex gap-3 mb-6 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm ${
                selectedCategory === cat
                  ? "bg-(--spc-green) text-white"
                  : "bg-white border"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* LEFT */}
          <div className="lg:col-span-2">

            {/* FEATURED */}
            {featured && (
              <div className="bg-white rounded-xl shadow overflow-hidden mb-6">
                {featured.image && (
                  <img
                    src={featured.image}
                    className="w-full h-64 object-cover"
                  />
                )}

                <div className="p-6">
                  <p className="text-(--spc-gold) text-sm font-semibold">
                    {featured.category}
                  </p>

                  <h2 className="text-2xl font-bold mb-2">
                    {featured.title}
                  </h2>

                  <p className="text-gray-600 mb-3">
                    {featured.content}
                  </p>

                  <p className="text-xs text-gray-400">
                    {new Date(featured.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
            )}

            {/* OTHER NEWS */}
            <div className="grid md:grid-cols-2 gap-6">
              {others.map(item => (
                
                <Link key={item.id} href={`/news/${item.id}`}>
                  <div className="bg-white rounded-xl shadow overflow-hidden cursor-pointer hover:shadow-lg transition">
                    
                    {item.image && (
                      <img
                        src={item.image}
                        className="w-full h-40 object-cover"
                      />
                    )}

                    <div className="p-4">
                      <p className="text-(--spc-gold) text-xs font-semibold">
                        {item.category}
                      </p>

                      <h3 className="font-bold text-lg">
                        {item.title}
                      </h3>

                      <p className="text-gray-600 text-sm mb-2">
                        {item.content}
                      </p>

                      <p className="text-xs text-gray-400">
                        {new Date(item.createdAt).toLocaleString()}
                      </p>
                    </div>

                  </div>
                </Link>

              ))}
            </div>

          </div>

          {/* RIGHT SIDEBAR */}
          <div>

            <div className="bg-white p-5 rounded-xl shadow mb-6">
              <h3 className="font-bold mb-3 text-(--spc-green)">
                Quick Info
              </h3>

              <p className="text-sm text-gray-600 mb-2">
                Stay updated with the latest announcements from SPC.
              </p>

              <a
                href="https://www.facebook.com/sanpablocollegesspcofficial"
                target="_blank"
                className="text-(--spc-green) font-semibold text-sm"
              >
                Visit Facebook →
              </a>
            </div>

            {/* FACEBOOK EMBED */}
            <div className="bg-white p-4 rounded-xl shadow">
              <iframe
                src="https://www.facebook.com/plugins/page.php?href=https://www.facebook.com/sanpablocollegesspcofficial&tabs=timeline&width=500&height=600"
                width="100%"
                height="600"
                style={{ border: "none", overflow: "hidden" }}
              ></iframe>
            </div>

          </div>

        </div>
      </div>
    </main>
  )
}
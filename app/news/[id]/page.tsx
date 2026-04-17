"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import Navbar from "@/components/Navbar"
import { getNews, NewsItem } from "@/lib/mockNews"
import Link from "next/link"

export default function NewsArticlePage() {
  const params = useParams()
  const id = Number(params.id)

  const [article, setArticle] = useState<NewsItem | null>(null)

  useEffect(() => {
    const news = getNews()
    const found = news.find(n => n.id === id)
    setArticle(found || null)
  }, [id])

  if (!article) {
    return (
      <main className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="p-10 text-center">
          <h2 className="text-xl font-bold text-red-500">
            Article not found
          </h2>

          <Link href="/news" className="text-(--spc-green)">
            ← Back to News
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-4xl mx-auto p-10">

        {/* BACK */}
        <Link
          href="/news"
          className="text-(--spc-green) text-sm mb-4 inline-block"
        >
          ← Back to News
        </Link>

        {/* IMAGE */}
        {article.image && (
          <img
            src={article.image}
            className="w-full h-80 object-cover rounded-xl mb-6"
          />
        )}

        {/* CATEGORY */}
        <p className="text-(--spc-gold) font-semibold mb-2">
          {article.category}
        </p>

        {/* TITLE */}
        <h1 className="text-3xl font-bold mb-4">
          {article.title}
        </h1>

        {/* DATE */}
        <p className="text-gray-400 text-sm mb-6">
          {new Date(article.createdAt).toLocaleString()}
        </p>

        {/* CONTENT */}
        <p className="text-gray-700 leading-relaxed whitespace-pre-line">
          {article.content}
        </p>

      </div>
    </main>
  )
}
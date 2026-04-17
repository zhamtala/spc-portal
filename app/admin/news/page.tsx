"use client"

import { useState } from "react"
import { getNews, addNews, updateNews, deleteNews, NewsItem } from "@/lib/mockNews"

export default function AdminNewsDashboard() {
  const [news, setNews] = useState<NewsItem[]>(getNews())
  const [form, setForm] = useState({ title: "", content: "", category: "", image: "" })
  const [editingId, setEditingId] = useState<number | null>(null)

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.title || !form.content || !form.category) return alert("All fields are required")

    if (editingId) {
      updateNews(editingId, form)
      setEditingId(null)
    } else {
      addNews(form)
    }

    setNews([...getNews()])
    setForm({ title: "", content: "", category: "", image: "" })
  }

  function handleEdit(item: NewsItem) {
    setForm({
      title: item.title,
      content: item.content,
      category: item.category,
      image: item.image || ""
    })
    setEditingId(item.id)
  }

  function handleDelete(id: number) {
    if (confirm("Are you sure you want to delete this post?")) {
      deleteNews(id)
      setNews(getNews())
    }
  }

  return (
    <div className="p-10 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-(--spc-green) mb-6">Admin News Dashboard</h1>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow mb-8 space-y-4">
        <input
          type="text"
          name="title"
          placeholder="News Title"
          value={form.title}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        <textarea
          name="content"
          placeholder="News Content"
          value={form.content}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          rows={4}
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL (optional)"
          value={form.image}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        <select name="category" value={form.category} onChange={handleChange} className="w-full border p-2 rounded">
          <option value="">Select Category</option>
          <option value="Enrollment">Enrollment</option>
          <option value="Events">Events</option>
          <option value="Announcements">Announcements</option>
          <option value="General">General</option>
        </select>

        <button type="submit" className="bg-(--spc-green) text-white px-4 py-2 rounded">
          {editingId ? "Update News" : "Add News"}
        </button>
      </form>

      <div className="space-y-4">
        {news.map(item => (
          <div key={item.id} className="bg-white p-4 rounded-xl shadow flex justify-between items-start">
            <div>
              <p className="text-(--spc-gold) text-sm mb-1">{item.category}</p>
              <h2 className="font-bold text-lg">{item.title}</h2>
              <p className="text-gray-600">{item.content}</p>
              {item.image && (
                <img src={item.image} alt="news" className="w-full h-40 object-cover mt-2 rounded" />
              )}
              <p className="text-xs text-gray-400">{new Date(item.createdAt).toLocaleString()}</p>
            </div>

            <div className="flex flex-col gap-2">
              <button
                onClick={() => handleEdit(item)}
                className="bg-(--spc-green) text-white px-3 py-1 rounded text-sm"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                className="bg-red-500 text-white px-3 py-1 rounded text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
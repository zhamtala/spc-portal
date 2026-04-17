"use client"

import { useState, useEffect } from "react"
import Navbar from "@/components/Navbar"
import { forumPosts as defaultPosts, ForumPost } from "@/lib/mockForum"

export default function ForumPage() {
  const [posts, setPosts] = useState<ForumPost[]>([])
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [category, setCategory] = useState("Enrollment")
  const [replyContents, setReplyContents] = useState<{ [key: number]: string }>({})
  const [user, setUser] = useState<any>(null)

  // Load data
  useEffect(() => {
    const storedUser = localStorage.getItem("spcUser")
    if (storedUser) setUser(JSON.parse(storedUser))

    const savedPosts = localStorage.getItem("spcForum")
    if (savedPosts) setPosts(JSON.parse(savedPosts))
    else setPosts(defaultPosts)
  }, [])

  // Save posts
  useEffect(() => {
    localStorage.setItem("spcForum", JSON.stringify(posts))
  }, [posts])

  // Create post
  const handlePost = () => {
    if (!title || !content) return alert("Fill all fields")

    const newPost: ForumPost = {
      id: Date.now(),
      title,
      content,
      category,
      author: user ? user.name : "Visitor",
      role: user ? user.role : "visitor",
      authorStudentId:
        user?.role === "student" ? user.studentId : undefined,
      createdAt: new Date().toISOString(),
      replies: []
    }

    setPosts([newPost, ...posts])
    setTitle("")
    setContent("")
  }

  // Reply
  const handleReply = (postId: number) => {
    if (!user || (user.role !== "admin" && user.role !== "personnel")) {
      return alert("Only admin/personnel can reply")
    }

    const replyContent = replyContents[postId]
    if (!replyContent) return

    const updated = posts.map(p =>
      p.id === postId
        ? {
            ...p,
            replies: [
              ...p.replies,
              {
                author: user.name,
                role: user.role,
                content: replyContent,
                createdAt: new Date().toISOString()
              }
            ]
          }
        : p
    )

    setPosts(updated)
    setReplyContents(prev => ({ ...prev, [postId]: "" }))
  }

  // Role colors
  const roleColor = (role: string) => {
    switch (role) {
      case "student":
        return "text-(--spc-green)"
      case "parent":
        return "text-(--spc-gold)"
      case "personnel":
        return "text-blue-600"
      case "admin":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  // Parent filter
  let filteredPosts = posts
  if (user?.role === "parent" && user.childStudentId) {
    filteredPosts = posts.filter(
      post =>
        post.authorStudentId === user.childStudentId ||
        post.role === "admin" ||
        post.role === "personnel"
    )
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="p-10 max-w-6xl mx-auto flex flex-col lg:flex-row gap-6">

        {/* POSTS */}
        <div className="flex-1">
          {filteredPosts.map(post => (
            <div key={post.id} className="bg-white p-6 rounded-xl shadow mb-6">

              <h3 className="font-bold text-lg">{post.title}</h3>

              <p className="text-xs text-(--spc-gold) font-semibold">
                {post.category}
              </p>

              <p className="text-gray-600 mb-2">{post.content}</p>

              <p className={`text-sm ${roleColor(post.role)}`}>
                {post.author} ({post.role})
              </p>

              <p className="text-xs text-gray-400 mb-2">
                {new Date(post.createdAt).toLocaleString()}
              </p>

              {/* Replies */}
              {post.replies.length > 0 && (
                <div className="ml-4 border-l pl-4 mt-2">
                  {post.replies.map((r, i) => (
                    <div key={i} className="mb-2">
                      <p>{r.content}</p>
                      <p className={`text-xs ${roleColor(r.role)}`}>
                        {r.author} ({r.role})
                      </p>
                      <p className="text-xs text-gray-400">
                        {new Date(r.createdAt).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Reply */}
              {user && (user.role === "admin" || user.role === "personnel") && (
                <div className="mt-3 flex gap-2">
                  <input
                    className="border p-2 flex-1 rounded"
                    placeholder="Reply..."
                    value={replyContents[post.id] || ""}
                    onChange={e =>
                      setReplyContents(prev => ({
                        ...prev,
                        [post.id]: e.target.value
                      }))
                    }
                  />
                  <button
                    onClick={() => handleReply(post.id)}
                    className="bg-(--spc-green) text-white px-3 rounded"
                  >
                    Reply
                  </button>
                </div>
              )}

            </div>
          ))}
        </div>

        {/* CREATE POST */}
        <div className="w-full lg:w-96">
          <div className="bg-white p-6 rounded-xl shadow sticky top-6">

            <h2 className="font-bold mb-3 text-(--spc-green)">
              New Post
            </h2>

            <select
              className="border p-2 w-full mb-3 rounded"
              value={category}
              onChange={e => setCategory(e.target.value)}
            >
              <option>Enrollment</option>
              <option>Tuition</option>
              <option>Schedule</option>
              <option>General</option>
            </select>

            <input
              className="border p-2 w-full mb-3 rounded"
              placeholder="Title"
              value={title}
              onChange={e => setTitle(e.target.value)}
            />

            <textarea
              className="border p-2 w-full mb-3 rounded"
              placeholder="Content"
              value={content}
              onChange={e => setContent(e.target.value)}
            />

            <button
              onClick={handlePost}
              className="bg-(--spc-green) text-white w-full py-2 rounded"
            >
              Post
            </button>

          </div>
        </div>

      </div>
    </main>
  )
}
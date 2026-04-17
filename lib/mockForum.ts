export type ForumPost = {
  id: number
  title: string
  content: string
  author: string
  role: string
  category: string
  createdAt: string
  authorStudentId?: string
  replies: {
    author: string
    role: string
    content: string
    createdAt: string
  }[]
}

export const forumPosts: ForumPost[] = [
  {
    id: 1,
    title: "Enrollment period?",
    content: "When does enrollment start?",
    author: "Juan Dela Cruz",
    role: "student",
    category: "Enrollment",
    createdAt: new Date().toISOString(),
    authorStudentId: "2023001",
    replies: [
      {
        author: "Admin",
        role: "admin",
        content: "Enrollment starts June 1.",
        createdAt: new Date().toISOString()
      }
    ]
  }
]
export type NewsItem = {
  id: number
  title: string
  content: string
  image?: string
  category: string
  createdAt: string
}

const STORAGE_KEY = "spc_news"

// Load from localStorage
function loadNews(): NewsItem[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(STORAGE_KEY)
  return data ? JSON.parse(data) : []
}

// Save to localStorage
function saveNews(news: NewsItem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(news))
}

export function getNews(): NewsItem[] {
  return loadNews().sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )
}

export function addNews(item: Omit<NewsItem, "id" | "createdAt">) {
  const news = loadNews()

  const newItem: NewsItem = {
    ...item,
    id: news.length ? Math.max(...news.map(n => n.id)) + 1 : 1,
    createdAt: new Date().toISOString(),
  }

  const updated = [newItem, ...news]
  saveNews(updated)
}

export function updateNews(id: number, updatedData: Partial<NewsItem>) {
  const news = loadNews().map(n =>
    n.id === id ? { ...n, ...updatedData } : n
  )
  saveNews(news)
}

export function deleteNews(id: number) {
  const news = loadNews().filter(n => n.id !== id)
  saveNews(news)
}
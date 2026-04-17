export type User = {
  id: number
  name: string
  email: string
  role: "admin" | "student" | "personnel" | "parent"
  studentId?: string // for parents linking to child
  personnelId?: string
  password: string
  access: 1 | 0 // 1 = active, 0 = blocked
}

// Mock user list
export const users: User[] = [
  {
    id: 1,
    name: "Admin User",
    email: "admin@spc.edu.ph",
    role: "admin",
    password: "admin123",
    access: 1,
  },
  {
    id: 2,
    name: "John Student",
    email: "john@student.spcollege.edu.ph",
    role: "student",
    studentId: "SPC2023001",
    password: "student123",
    access: 1,
  },
  {
    id: 3,
    name: "Jane Parent",
    email: "jane.parent@example.com",
    role: "parent",
    studentId: "SPC2023001",
    password: "parent123",
    access: 1,
  },
  {
    id: 4,
    name: "Peter Personnel",
    email: "peter.personnel@spc.edu.ph",
    role: "personnel",
    personnelId: "PERS001",
    password: "personnel123",
    access: 1,
  },
]

// Helper functions
export function getUsers() {
  return users
}

export function findUserByEmail(email: string) {
  return users.find(u => u.email === email)
}
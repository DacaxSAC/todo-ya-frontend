// Mock data for development
const mockUsers = [
  {
    id: '1',
    name: 'Juan Pérez',
    email: 'juan@example.com',
    role: 'user',
    status: 'active',
    avatar: null,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: '2',
    name: 'María García',
    email: 'maria@example.com',
    role: 'provider',
    status: 'active',
    avatar: null,
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10')
  },
  {
    id: '3',
    name: 'Carlos López',
    email: 'carlos@example.com',
    role: 'user',
    status: 'inactive',
    avatar: null,
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05')
  }
]

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

export const userService = {
  // Get all users
  async getUsers() {
    await delay(500)
    return {
      data: mockUsers,
      total: mockUsers.length
    }
  },

  // Get user by ID
  async getUserById(id) {
    await delay(300)
    const user = mockUsers.find(u => u.id === id)
    if (!user) {
      throw new Error('Usuario no encontrado')
    }
    return user
  },

  // Create new user
  async createUser(userData) {
    await delay(500)
    const newUser = {
      id: Date.now().toString(),
      ...userData,
      createdAt: new Date(),
      updatedAt: new Date()
    }
    mockUsers.push(newUser)
    return newUser
  },

  // Update user
  async updateUser(id, userData) {
    await delay(500)
    const userIndex = mockUsers.findIndex(u => u.id === id)
    if (userIndex === -1) {
      throw new Error('Usuario no encontrado')
    }
    mockUsers[userIndex] = {
      ...mockUsers[userIndex],
      ...userData,
      updatedAt: new Date()
    }
    return mockUsers[userIndex]
  },

  // Delete user
  async deleteUser(id) {
    await delay(500)
    const userIndex = mockUsers.findIndex(u => u.id === id)
    if (userIndex === -1) {
      throw new Error('Usuario no encontrado')
    }
    mockUsers.splice(userIndex, 1)
    return { success: true }
  }
}
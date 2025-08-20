// Mock data for dashboard statistics
const mockStats = {
  users: {
    total: 1250,
    active: 1180,
    new: 45,
    growth: 12.5
  },
  services: {
    total: 89,
    active: 76,
    pending: 13,
    growth: 8.3
  },
  orders: {
    total: 2340,
    completed: 2180,
    pending: 160,
    growth: 15.7
  },
  revenue: {
    total: 45600000,
    thisMonth: 3800000,
    lastMonth: 3200000,
    growth: 18.75
  }
}

const mockRecentOrders = [
  {
    id: '1',
    customerName: 'Juan Pérez',
    serviceName: 'Limpieza de Hogar',
    amount: 25000,
    status: 'completed',
    date: new Date('2024-01-20')
  },
  {
    id: '2',
    customerName: 'Ana García',
    serviceName: 'Reparación de Plomería',
    amount: 35000,
    status: 'pending',
    date: new Date('2024-01-19')
  },
  {
    id: '3',
    customerName: 'Carlos López',
    serviceName: 'Instalación Eléctrica',
    amount: 45000,
    status: 'in_progress',
    date: new Date('2024-01-18')
  }
]

const mockTopServices = [
  {
    id: '1',
    name: 'Limpieza de Hogar',
    orders: 145,
    revenue: 3625000,
    growth: 12.5
  },
  {
    id: '2',
    name: 'Reparación de Plomería',
    orders: 89,
    revenue: 3115000,
    growth: 8.3
  },
  {
    id: '3',
    name: 'Instalación Eléctrica',
    orders: 67,
    revenue: 3015000,
    growth: 15.7
  }
]

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

export const dashboardService = {
  // Get dashboard statistics
  async getStats() {
    await delay(500)
    return mockStats
  },

  // Get recent orders
  async getRecentOrders() {
    await delay(400)
    return mockRecentOrders
  },

  // Get top services
  async getTopServices() {
    await delay(400)
    return mockTopServices
  },

  // Get revenue chart data
  async getRevenueChart() {
    await delay(600)
    return {
      labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
      data: [2800000, 3200000, 2900000, 3500000, 3100000, 3800000]
    }
  }
}
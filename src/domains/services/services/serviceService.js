// Mock data for development
const mockServices = [
  {
    id: '1',
    name: 'Limpieza de Hogar',
    description: 'Servicio completo de limpieza para tu hogar',
    category: 'cleaning',
    status: 'active',
    price: 25000,
    duration: 120,
    providerId: '2',
    providerName: 'María García',
    rating: 4.8,
    reviewCount: 45,
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10')
  },
  {
    id: '2',
    name: 'Reparación de Plomería',
    description: 'Reparación de tuberías y grifos',
    category: 'plumbing',
    status: 'active',
    price: 35000,
    duration: 90,
    providerId: '3',
    providerName: 'Carlos López',
    rating: 4.5,
    reviewCount: 32,
    createdAt: new Date('2024-01-08'),
    updatedAt: new Date('2024-01-08')
  },
  {
    id: '3',
    name: 'Instalación Eléctrica',
    description: 'Instalación y reparación de sistemas eléctricos',
    category: 'electrical',
    status: 'pending',
    price: 45000,
    duration: 180,
    providerId: '4',
    providerName: 'Ana Rodríguez',
    rating: 4.9,
    reviewCount: 28,
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05')
  }
]

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

export const serviceService = {
  // Get all services
  async getServices() {
    await delay(500)
    return {
      data: mockServices,
      total: mockServices.length
    }
  },

  // Get service by ID
  async getServiceById(id) {
    await delay(300)
    const service = mockServices.find(s => s.id === id)
    if (!service) {
      throw new Error('Servicio no encontrado')
    }
    return service
  },

  // Create new service
  async createService(serviceData) {
    await delay(500)
    const newService = {
      id: Date.now().toString(),
      ...serviceData,
      createdAt: new Date(),
      updatedAt: new Date()
    }
    mockServices.push(newService)
    return newService
  },

  // Update service
  async updateService(id, serviceData) {
    await delay(500)
    const serviceIndex = mockServices.findIndex(s => s.id === id)
    if (serviceIndex === -1) {
      throw new Error('Servicio no encontrado')
    }
    mockServices[serviceIndex] = {
      ...mockServices[serviceIndex],
      ...serviceData,
      updatedAt: new Date()
    }
    return mockServices[serviceIndex]
  },

  // Delete service
  async deleteService(id) {
    await delay(500)
    const serviceIndex = mockServices.findIndex(s => s.id === id)
    if (serviceIndex === -1) {
      throw new Error('Servicio no encontrado')
    }
    mockServices.splice(serviceIndex, 1)
    return { success: true }
  },

  // Get services by category
  async getServicesByCategory(category) {
    await delay(400)
    const filteredServices = mockServices.filter(s => s.category === category)
    return {
      data: filteredServices,
      total: filteredServices.length
    }
  }
}
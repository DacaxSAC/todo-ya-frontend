import React, { useState, useEffect } from 'react'
import { Button, Text, Icon, Input } from '@atoms'
import { Card, FormField } from '@molecules'
import { serviceService } from '@domains'
import { cn } from '@utils/cn'

const ServiceRow = ({ service, onEdit, onDelete, onToggleStatus }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-success-600 bg-success-100'
      case 'inactive': return 'text-gray-600 bg-gray-100'
      case 'pending': return 'text-warning-600 bg-warning-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getCategoryColor = (category) => {
    const colors = {
      cleaning: 'text-blue-600 bg-blue-100',
      plumbing: 'text-indigo-600 bg-indigo-100',
      electrical: 'text-yellow-600 bg-yellow-100',
      gardening: 'text-green-600 bg-green-100',
      painting: 'text-purple-600 bg-purple-100',
      carpentry: 'text-orange-600 bg-orange-100',
      other: 'text-gray-600 bg-gray-100'
    }
    return colors[category] || colors.other
  }

  const getCategoryIcon = (category) => {
    const icons = {
      cleaning: 'Sparkles',
      plumbing: 'Wrench',
      electrical: 'Zap',
      gardening: 'Flower',
      painting: 'Palette',
      carpentry: 'Hammer',
      other: 'Settings'
    }
    return icons[category] || icons.other
  }

  return (
    <tr className="border-b border-gray-200 hover:bg-gray-50">
      <td className="px-6 py-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
            <Icon 
              name={getCategoryIcon(service.category)} 
              size={20} 
              className="text-primary-600" 
            />
          </div>
          <div>
            <Text variant="body" weight="medium">{service.name}</Text>
            <Text variant="small" color="muted" className="line-clamp-1">
              {service.description}
            </Text>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <span className={cn(
          'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
          getCategoryColor(service.category)
        )}>
          <Icon name={getCategoryIcon(service.category)} size={12} className="mr-1" />
          {service.category}
        </span>
      </td>
      <td className="px-6 py-4">
        <Text variant="body" weight="medium">
          ${service.price.toFixed(2)}
        </Text>
      </td>
      <td className="px-6 py-4">
        <span className={cn(
          'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
          getStatusColor(service.status)
        )}>
          {service.status}
        </span>
      </td>
      <td className="px-6 py-4">
        <Text variant="small" color="muted">
          {service.provider}
        </Text>
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(service)}
          >
            <Icon name="Edit" size={16} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onToggleStatus(service)}
          >
            <Icon name={service.status === 'active' ? 'EyeOff' : 'Eye'} size={16} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(service)}
            className="text-danger-600 hover:text-danger-700"
          >
            <Icon name="Trash2" size={16} />
          </Button>
        </div>
      </td>
    </tr>
  )
}

const Services = () => {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  useEffect(() => {
    loadServices()
  }, [])

  const loadServices = async () => {
    try {
      setLoading(true)
      const data = await serviceService.getServices()
      setServices(data)
    } catch (error) {
      console.error('Error loading services:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (service) => {
    // TODO: Implementar modal de edición
    console.log('Edit service:', service)
  }

  const handleDelete = async (service) => {
    if (window.confirm(`¿Estás seguro de que quieres eliminar el servicio "${service.name}"?`)) {
      try {
        await serviceService.deleteService(service.id)
        await loadServices()
      } catch (error) {
        console.error('Error deleting service:', error)
      }
    }
  }

  const handleToggleStatus = async (service) => {
    try {
      const newStatus = service.status === 'active' ? 'inactive' : 'active'
      await serviceService.updateService(service.id, { status: newStatus })
      await loadServices()
    } catch (error) {
      console.error('Error updating service status:', error)
    }
  }

  const filteredServices = services.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.provider.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === 'all' || service.category === categoryFilter
    const matchesStatus = statusFilter === 'all' || service.status === statusFilter
    
    return matchesSearch && matchesCategory && matchesStatus
  })

  const getServiceStats = () => {
    const total = services.length
    const active = services.filter(s => s.status === 'active').length
    const avgPrice = services.length > 0 
      ? services.reduce((sum, s) => sum + s.price, 0) / services.length 
      : 0
    
    return { total, active, avgPrice }
  }

  const stats = getServiceStats()

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Text variant="body" color="muted">Cargando servicios...</Text>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Text as="h1" variant="h1" weight="bold">Servicios</Text>
          <Text variant="body" color="muted">Gestiona los servicios disponibles en la plataforma</Text>
        </div>
        <Button variant="primary">
          <Icon name="Plus" size={16} className="mr-2" />
          Nuevo Servicio
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Icon name="Settings" size={24} className="text-blue-600" />
            </div>
            <div>
              <Text variant="h3" weight="bold">{stats.total}</Text>
              <Text variant="small" color="muted">Total de servicios</Text>
            </div>
          </div>
        </Card>
        
        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Icon name="CheckCircle" size={24} className="text-green-600" />
            </div>
            <div>
              <Text variant="h3" weight="bold">{stats.active}</Text>
              <Text variant="small" color="muted">Servicios activos</Text>
            </div>
          </div>
        </Card>
        
        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Icon name="DollarSign" size={24} className="text-purple-600" />
            </div>
            <div>
              <Text variant="h3" weight="bold">${stats.avgPrice.toFixed(2)}</Text>
              <Text variant="small" color="muted">Precio promedio</Text>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <FormField label="Buscar">
            <Input
              type="text"
              placeholder="Buscar servicios..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </FormField>
          
          <FormField label="Categoría">
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="all">Todas las categorías</option>
              <option value="cleaning">Limpieza</option>
              <option value="plumbing">Plomería</option>
              <option value="electrical">Electricidad</option>
              <option value="gardening">Jardinería</option>
              <option value="painting">Pintura</option>
              <option value="carpentry">Carpintería</option>
              <option value="other">Otros</option>
            </select>
          </FormField>
          
          <FormField label="Estado">
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">Todos los estados</option>
              <option value="active">Activo</option>
              <option value="inactive">Inactivo</option>
              <option value="pending">Pendiente</option>
            </select>
          </FormField>
          
          <div className="flex items-end">
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm('')
                setCategoryFilter('all')
                setStatusFilter('all')
              }}
            >
              <Icon name="X" size={16} className="mr-2" />
              Limpiar
            </Button>
          </div>
        </div>
      </Card>

      {/* Services Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left">
                  <Text variant="small" weight="medium" color="muted">Servicio</Text>
                </th>
                <th className="px-6 py-3 text-left">
                  <Text variant="small" weight="medium" color="muted">Categoría</Text>
                </th>
                <th className="px-6 py-3 text-left">
                  <Text variant="small" weight="medium" color="muted">Precio</Text>
                </th>
                <th className="px-6 py-3 text-left">
                  <Text variant="small" weight="medium" color="muted">Estado</Text>
                </th>
                <th className="px-6 py-3 text-left">
                  <Text variant="small" weight="medium" color="muted">Proveedor</Text>
                </th>
                <th className="px-6 py-3 text-left">
                  <Text variant="small" weight="medium" color="muted">Acciones</Text>
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredServices.length > 0 ? (
                filteredServices.map((service) => (
                  <ServiceRow
                    key={service.id}
                    service={service}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onToggleStatus={handleToggleStatus}
                  />
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center space-y-2">
                      <Icon name="Settings" size={48} className="text-gray-400" />
                      <Text variant="body" color="muted">No se encontraron servicios</Text>
                      <Text variant="small" color="muted">
                        {searchTerm || categoryFilter !== 'all' || statusFilter !== 'all'
                          ? 'Intenta ajustar los filtros'
                          : 'Comienza agregando tu primer servicio'
                        }
                      </Text>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}

export default Services
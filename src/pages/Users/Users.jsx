import React, { useState, useEffect } from 'react'
import { Button, Text, Icon, Input } from '@atoms'
import { Card, FormField } from '@molecules'
import { userService } from '@domains'
import { cn } from '@utils/cn'

const UserRow = ({ user, onEdit, onDelete, onToggleStatus }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-success-600 bg-success-100'
      case 'inactive': return 'text-gray-600 bg-gray-100'
      case 'suspended': return 'text-danger-600 bg-danger-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getRoleColor = (role) => {
    switch (role) {
      case 'admin': return 'text-purple-600 bg-purple-100'
      case 'provider': return 'text-blue-600 bg-blue-100'
      case 'customer': return 'text-green-600 bg-green-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <tr className="border-b border-gray-200 hover:bg-gray-50">
      <td className="px-6 py-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
            <Text variant="small" weight="medium" className="text-primary-600">
              {user.name.charAt(0).toUpperCase()}
            </Text>
          </div>
          <div>
            <Text variant="body" weight="medium">{user.name}</Text>
            <Text variant="small" color="muted">{user.email}</Text>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <span className={cn(
          'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
          getRoleColor(user.role)
        )}>
          {user.role}
        </span>
      </td>
      <td className="px-6 py-4">
        <span className={cn(
          'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
          getStatusColor(user.status)
        )}>
          {user.status}
        </span>
      </td>
      <td className="px-6 py-4">
        <Text variant="small" color="muted">
          {new Date(user.createdAt).toLocaleDateString()}
        </Text>
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(user)}
          >
            <Icon name="Edit" size={16} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onToggleStatus(user)}
          >
            <Icon name={user.status === 'active' ? 'UserX' : 'UserCheck'} size={16} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(user)}
            className="text-danger-600 hover:text-danger-700"
          >
            <Icon name="Trash2" size={16} />
          </Button>
        </div>
      </td>
    </tr>
  )
}

const Users = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  useEffect(() => {
    loadUsers()
  }, [])

  const loadUsers = async () => {
    try {
      setLoading(true)
      const data = await userService.getUsers()
      setUsers(data)
    } catch (error) {
      console.error('Error loading users:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (user) => {
    // TODO: Implementar modal de edición
    console.log('Edit user:', user)
  }

  const handleDelete = async (user) => {
    if (window.confirm(`¿Estás seguro de que quieres eliminar a ${user.name}?`)) {
      try {
        await userService.deleteUser(user.id)
        await loadUsers()
      } catch (error) {
        console.error('Error deleting user:', error)
      }
    }
  }

  const handleToggleStatus = async (user) => {
    try {
      const newStatus = user.status === 'active' ? 'inactive' : 'active'
      await userService.updateUser(user.id, { status: newStatus })
      await loadUsers()
    } catch (error) {
      console.error('Error updating user status:', error)
    }
  }

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = roleFilter === 'all' || user.role === roleFilter
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter
    
    return matchesSearch && matchesRole && matchesStatus
  })

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Text variant="body" color="muted">Cargando usuarios...</Text>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Text as="h1" variant="h1" weight="bold">Usuarios</Text>
          <Text variant="body" color="muted">Gestiona los usuarios de la plataforma</Text>
        </div>
        <Button variant="primary">
          <Icon name="Plus" size={16} className="mr-2" />
          Nuevo Usuario
        </Button>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <FormField label="Buscar">
            <Input
              type="text"
              placeholder="Buscar por nombre o email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </FormField>
          
          <FormField label="Rol">
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
            >
              <option value="all">Todos los roles</option>
              <option value="admin">Administrador</option>
              <option value="provider">Proveedor</option>
              <option value="customer">Cliente</option>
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
              <option value="suspended">Suspendido</option>
            </select>
          </FormField>
          
          <div className="flex items-end">
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm('')
                setRoleFilter('all')
                setStatusFilter('all')
              }}
            >
              <Icon name="X" size={16} className="mr-2" />
              Limpiar
            </Button>
          </div>
        </div>
      </Card>

      {/* Users Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left">
                  <Text variant="small" weight="medium" color="muted">Usuario</Text>
                </th>
                <th className="px-6 py-3 text-left">
                  <Text variant="small" weight="medium" color="muted">Rol</Text>
                </th>
                <th className="px-6 py-3 text-left">
                  <Text variant="small" weight="medium" color="muted">Estado</Text>
                </th>
                <th className="px-6 py-3 text-left">
                  <Text variant="small" weight="medium" color="muted">Fecha de registro</Text>
                </th>
                <th className="px-6 py-3 text-left">
                  <Text variant="small" weight="medium" color="muted">Acciones</Text>
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <UserRow
                    key={user.id}
                    user={user}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onToggleStatus={handleToggleStatus}
                  />
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center space-y-2">
                      <Icon name="Users" size={48} className="text-gray-400" />
                      <Text variant="body" color="muted">No se encontraron usuarios</Text>
                      <Text variant="small" color="muted">
                        {searchTerm || roleFilter !== 'all' || statusFilter !== 'all'
                          ? 'Intenta ajustar los filtros'
                          : 'Comienza agregando tu primer usuario'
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

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Icon name="Users" size={24} className="text-blue-600" />
            </div>
            <div>
              <Text variant="h3" weight="bold">{users.length}</Text>
              <Text variant="small" color="muted">Total de usuarios</Text>
            </div>
          </div>
        </Card>
        
        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Icon name="UserCheck" size={24} className="text-green-600" />
            </div>
            <div>
              <Text variant="h3" weight="bold">
                {users.filter(u => u.status === 'active').length}
              </Text>
              <Text variant="small" color="muted">Usuarios activos</Text>
            </div>
          </div>
        </Card>
        
        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Icon name="Shield" size={24} className="text-purple-600" />
            </div>
            <div>
              <Text variant="h3" weight="bold">
                {users.filter(u => u.role === 'provider').length}
              </Text>
              <Text variant="small" color="muted">Proveedores</Text>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Users
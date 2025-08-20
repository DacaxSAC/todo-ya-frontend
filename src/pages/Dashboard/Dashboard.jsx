import React, { useState, useEffect } from 'react'
import { Text, Icon } from '@atoms'
import { Card } from '@molecules'
import { dashboardService } from '@domains'
import { cn } from '@utils/cn'

const StatCard = ({ title, value, subtitle, icon, trend, className }) => {
  const isPositive = trend > 0
  
  return (
    <Card className={cn('p-6', className)}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <Text variant="small" color="muted" className="mb-1">
            {title}
          </Text>
          <Text as="h3" variant="h3" weight="bold" className="mb-1">
            {value}
          </Text>
          <div className="flex items-center space-x-2">
            <Icon 
              name={isPositive ? 'TrendingUp' : 'TrendingDown'} 
              size={16} 
              className={isPositive ? 'text-success-600' : 'text-danger-600'}
            />
            <Text 
              variant="small" 
              color={isPositive ? 'success' : 'danger'}
              weight="medium"
            >
              {Math.abs(trend)}%
            </Text>
            <Text variant="small" color="muted">
              {subtitle}
            </Text>
          </div>
        </div>
        <div className="ml-4">
          <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
            <Icon name={icon} size={24} className="text-primary-600" />
          </div>
        </div>
      </div>
    </Card>
  )
}

const Dashboard = () => {
  const [stats, setStats] = useState(null)
  const [recentOrders, setRecentOrders] = useState([])
  const [topServices, setTopServices] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const [statsData, ordersData, servicesData] = await Promise.all([
          dashboardService.getStats(),
          dashboardService.getRecentOrders(),
          dashboardService.getTopServices()
        ])
        
        setStats(statsData)
        setRecentOrders(ordersData)
        setTopServices(servicesData)
      } catch (error) {
        console.error('Error loading dashboard data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadDashboardData()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Text variant="body" color="muted">Cargando dashboard...</Text>
      </div>
    )
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(amount)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Text as="h1" variant="h2" weight="bold" className="mb-2">
          Dashboard
        </Text>
        <Text variant="body" color="muted">
          Resumen general de la plataforma TodoYa
        </Text>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Usuarios"
          value={stats?.users.total.toLocaleString()}
          subtitle="vs mes anterior"
          icon="Users"
          trend={stats?.users.growth}
        />
        <StatCard
          title="Servicios Activos"
          value={stats?.services.active}
          subtitle="vs mes anterior"
          icon="Briefcase"
          trend={stats?.services.growth}
        />
        <StatCard
          title="Órdenes Totales"
          value={stats?.orders.total.toLocaleString()}
          subtitle="vs mes anterior"
          icon="ShoppingCart"
          trend={stats?.orders.growth}
        />
        <StatCard
          title="Ingresos"
          value={formatCurrency(stats?.revenue.thisMonth)}
          subtitle="este mes"
          icon="DollarSign"
          trend={stats?.revenue.growth}
        />
      </div>

      {/* Recent Orders and Top Services */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <Card title="Órdenes Recientes" className="h-fit">
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg">
                <div className="flex-1">
                  <Text variant="small" weight="medium" className="mb-1">
                    {order.customerName}
                  </Text>
                  <Text variant="caption" color="muted">
                    {order.serviceName}
                  </Text>
                </div>
                <div className="text-right">
                  <Text variant="small" weight="medium" className="mb-1">
                    {formatCurrency(order.amount)}
                  </Text>
                  <span className={cn(
                    'px-2 py-1 text-xs rounded-full',
                    order.status === 'completed' && 'bg-success-100 text-success-800',
                    order.status === 'pending' && 'bg-warning-100 text-warning-800',
                    order.status === 'in_progress' && 'bg-primary-100 text-primary-800'
                  )}>
                    {order.status === 'completed' && 'Completado'}
                    {order.status === 'pending' && 'Pendiente'}
                    {order.status === 'in_progress' && 'En Progreso'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Top Services */}
        <Card title="Servicios Más Populares" className="h-fit">
          <div className="space-y-4">
            {topServices.map((service, index) => (
              <div key={service.id} className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center">
                    <Text variant="small" weight="bold" color="white">
                      {index + 1}
                    </Text>
                  </div>
                  <div>
                    <Text variant="small" weight="medium" className="mb-1">
                      {service.name}
                    </Text>
                    <Text variant="caption" color="muted">
                      {service.orders} órdenes
                    </Text>
                  </div>
                </div>
                <div className="text-right">
                  <Text variant="small" weight="medium" className="mb-1">
                    {formatCurrency(service.revenue)}
                  </Text>
                  <div className="flex items-center space-x-1">
                    <Icon 
                      name="TrendingUp" 
                      size={12} 
                      className="text-success-600"
                    />
                    <Text variant="caption" color="success">
                      +{service.growth}%
                    </Text>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard
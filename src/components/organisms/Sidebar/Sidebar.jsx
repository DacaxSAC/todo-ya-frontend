import React from 'react'
import { Text } from '@atoms'
import { NavItem } from '@molecules'
import { cn } from '@utils/cn'

const Sidebar = ({ className, ...props }) => {
  const navigationItems = [
    {
      to: '/dashboard',
      icon: 'LayoutDashboard',
      label: 'Dashboard'
    },
    {
      to: '/users',
      icon: 'Users',
      label: 'Usuarios'
    },
    {
      to: '/services',
      icon: 'Briefcase',
      label: 'Servicios'
    },
    {
      to: '/orders',
      icon: 'ShoppingCart',
      label: 'Órdenes',
      badge: '12'
    },
    {
      to: '/analytics',
      icon: 'BarChart3',
      label: 'Analíticas'
    },
    {
      to: '/settings',
      icon: 'Settings',
      label: 'Configuración'
    }
  ]

  return (
    <aside 
      className={cn(
        'w-64 bg-white border-r border-secondary-200 h-full flex flex-col',
        className
      )}
      {...props}
    >
      {/* Logo/Brand */}
      <div className="p-6 border-b border-secondary-200">
        <Text as="h2" variant="h4" weight="bold" color="primary">
          TodoYa Admin
        </Text>
        <Text variant="small" color="muted">
          Panel de Administración
        </Text>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        <Text variant="caption" weight="medium" color="muted" className="px-4 py-2 uppercase tracking-wider">
          Navegación
        </Text>
        {navigationItems.map((item) => (
          <NavItem
            key={item.to}
            to={item.to}
            icon={item.icon}
            label={item.label}
            badge={item.badge}
          />
        ))}
      </nav>

      {/* User Info */}
      <div className="p-4 border-t border-secondary-200">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center">
            <Text variant="small" weight="medium" color="white">
              A
            </Text>
          </div>
          <div className="flex-1">
            <Text variant="small" weight="medium">
              Administrador
            </Text>
            <Text variant="caption" color="muted">
              admin@todoya.com
            </Text>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Icon, Text } from '@atoms'
import { cn } from '@utils/cn'

const NavItem = ({ 
  to,
  icon,
  label,
  badge,
  className,
  ...props 
}) => {
  const location = useLocation()
  const isActive = location.pathname === to
  
  return (
    <Link
      to={to}
      className={cn(
        'flex items-center px-4 py-3 rounded-lg transition-colors group',
        isActive 
          ? 'bg-primary-100 text-primary-700 border-r-2 border-primary-600' 
          : 'text-secondary-600 hover:bg-secondary-100 hover:text-secondary-900',
        className
      )}
      {...props}
    >
      {icon && (
        <Icon 
          name={icon} 
          size={20} 
          className={cn(
            'mr-3',
            isActive ? 'text-primary-600' : 'text-secondary-500 group-hover:text-secondary-700'
          )}
        />
      )}
      <Text 
        variant="small" 
        weight="medium"
        className="flex-1"
      >
        {label}
      </Text>
      {badge && (
        <span className={cn(
          'ml-2 px-2 py-1 text-xs rounded-full',
          isActive 
            ? 'bg-primary-200 text-primary-800'
            : 'bg-secondary-200 text-secondary-700'
        )}>
          {badge}
        </span>
      )}
    </Link>
  )
}

export default NavItem
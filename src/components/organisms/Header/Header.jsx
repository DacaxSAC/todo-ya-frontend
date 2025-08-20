import React from 'react'
import { Button, Text, Icon } from '@atoms'
import { cn } from '@utils/cn'

const Header = ({ title, subtitle, actions, className, ...props }) => {
  return (
    <header 
      className={cn(
        'bg-white border-b border-secondary-200 px-6 py-4',
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          {title && (
            <Text as="h1" variant="h2" weight="semibold" className="mb-1">
              {title}
            </Text>
          )}
          {subtitle && (
            <Text variant="body" color="muted">
              {subtitle}
            </Text>
          )}
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <Button variant="ghost" size="sm" className="relative">
            <Icon name="Bell" size={20} />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-danger-500 rounded-full"></span>
          </Button>
          
          {/* Search */}
          <Button variant="ghost" size="sm">
            <Icon name="Search" size={20} />
          </Button>
          
          {/* Custom Actions */}
          {actions && (
            <div className="flex items-center space-x-2">
              {actions}
            </div>
          )}
          
          {/* User Menu */}
          <div className="flex items-center space-x-3 pl-4 border-l border-secondary-200">
            <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center">
              <Text variant="small" weight="medium" color="white">
                A
              </Text>
            </div>
            <Button variant="ghost" size="sm">
              <Icon name="ChevronDown" size={16} />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
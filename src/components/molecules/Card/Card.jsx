import React from 'react'
import { Text } from '@atoms'
import { cn } from '@utils/cn'

const Card = ({ 
  title,
  subtitle,
  children,
  className,
  headerClassName,
  bodyClassName,
  ...props 
}) => {
  return (
    <div className={cn('card', className)} {...props}>
      {(title || subtitle) && (
        <div className={cn('p-6 border-b border-secondary-200', headerClassName)}>
          {title && (
            <Text as="h3" variant="h4" className="mb-1">
              {title}
            </Text>
          )}
          {subtitle && (
            <Text variant="small" color="muted">
              {subtitle}
            </Text>
          )}
        </div>
      )}
      <div className={cn('p-6', bodyClassName)}>
        {children}
      </div>
    </div>
  )
}

export default Card
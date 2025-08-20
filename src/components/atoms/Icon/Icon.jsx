import React from 'react'
import { cn } from '@utils/cn'
import * as LucideIcons from 'lucide-react'

const Icon = ({ 
  name,
  size = 20,
  color = 'currentColor',
  className,
  ...props 
}) => {
  const IconComponent = LucideIcons[name]
  
  if (!IconComponent) {
    console.warn(`Icon "${name}" not found in lucide-react`)
    return null
  }
  
  return (
    <IconComponent
      size={size}
      color={color}
      className={cn('inline-block', className)}
      {...props}
    />
  )
}

export default Icon
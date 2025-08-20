import React from 'react'
import { cn } from '@utils/cn'

const Text = ({ 
  as: Component = 'p',
  variant = 'body',
  weight = 'normal',
  color = 'default',
  className,
  children,
  ...props 
}) => {
  const variants = {
    h1: 'text-4xl font-bold',
    h2: 'text-3xl font-semibold',
    h3: 'text-2xl font-semibold',
    h4: 'text-xl font-medium',
    h5: 'text-lg font-medium',
    h6: 'text-base font-medium',
    body: 'text-base',
    small: 'text-sm',
    caption: 'text-xs'
  }
  
  const weights = {
    light: 'font-light',
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold'
  }
  
  const colors = {
    default: 'text-secondary-900',
    muted: 'text-secondary-600',
    light: 'text-secondary-500',
    primary: 'text-primary-600',
    success: 'text-success-600',
    warning: 'text-warning-600',
    danger: 'text-danger-600',
    white: 'text-white'
  }
  
  return (
    <Component
      className={cn(
        variants[variant],
        weights[weight],
        colors[color],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  )
}

export default Text
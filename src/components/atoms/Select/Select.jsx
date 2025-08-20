import React, { forwardRef } from 'react'
import { cn } from '@utils/cn'
import { Icon } from '../Icon'

const Select = forwardRef(({ 
  className, 
  error, 
  placeholder = 'Seleccionar...', 
  children, 
  ...props 
}, ref) => {
  return (
    <div className="relative">
      <select
        ref={ref}
        className={cn(
          'w-full px-3 py-2 pr-10 border rounded-md appearance-none bg-white',
          'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
          'disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed',
          error 
            ? 'border-danger-300 focus:ring-danger-500' 
            : 'border-gray-300',
          className
        )}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {children}
      </select>
      <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
        <Icon name="ChevronDown" size={16} className="text-gray-400" />
      </div>
    </div>
  )
})

Select.displayName = 'Select'

export default Select
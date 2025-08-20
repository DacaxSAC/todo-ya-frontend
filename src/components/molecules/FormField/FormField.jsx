import React from 'react'
import { Input, Text } from '@atoms'
import { cn } from '@utils/cn'

const FormField = ({ 
  label,
  error,
  required,
  className,
  inputClassName,
  ...inputProps 
}) => {
  return (
    <div className={cn('space-y-2', className)}>
      {label && (
        <Text 
          as="label" 
          variant="small" 
          weight="medium"
          className="block"
        >
          {label}
          {required && <span className="text-danger-500 ml-1">*</span>}
        </Text>
      )}
      <Input 
        className={inputClassName}
        error={!!error}
        {...inputProps}
      />
      {error && (
        <Text 
          variant="small" 
          color="danger"
          className="mt-1"
        >
          {error}
        </Text>
      )}
    </div>
  )
}

export default FormField
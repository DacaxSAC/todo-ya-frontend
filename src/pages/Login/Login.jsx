import React, { useState } from 'react'
import { Button, Text, Icon } from '@atoms'
import { FormField, Card } from '@molecules'
import { cn } from '@utils/cn'

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Limpiar error del campo cuando el usuario empiece a escribir
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.email) {
      newErrors.email = 'El email es requerido'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'El email no es válido'
    }
    
    if (!formData.password) {
      newErrors.password = 'La contraseña es requerida'
    } else if (formData.password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    setLoading(true)
    
    try {
      // Simular llamada a API
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Simular autenticación exitosa
      if (formData.email === 'admin@todoya.com' && formData.password === 'admin123') {
        if (onLogin) {
          onLogin()
        }
      } else {
        setErrors({ general: 'Credenciales incorrectas' })
      }
    } catch (error) {
      setErrors({ general: 'Error al iniciar sesión. Intenta nuevamente.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="mx-auto h-16 w-16 bg-primary-600 rounded-full flex items-center justify-center">
            <Icon name="Zap" size={32} className="text-white" />
          </div>
          <Text as="h1" variant="h1" weight="bold" className="mt-6">
            TodoYa Admin
          </Text>
          <Text variant="body" color="muted" className="mt-2">
            Inicia sesión en tu cuenta de administrador
          </Text>
        </div>

        {/* Login Form */}
        <Card className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {errors.general && (
              <div className="bg-danger-50 border border-danger-200 rounded-md p-4">
                <div className="flex items-center">
                  <Icon name="AlertCircle" size={16} className="text-danger-600 mr-2" />
                  <Text variant="small" className="text-danger-700">
                    {errors.general}
                  </Text>
                </div>
              </div>
            )}

            <FormField 
              label="Email" 
              error={errors.email}
              required
            >
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={cn(
                  'w-full px-3 py-2 border rounded-md',
                  'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
                  'disabled:bg-gray-50 disabled:text-gray-500',
                  errors.email 
                    ? 'border-danger-300 focus:ring-danger-500' 
                    : 'border-gray-300'
                )}
                placeholder="admin@todoya.com"
                disabled={loading}
              />
            </FormField>

            <FormField 
              label="Contraseña" 
              error={errors.password}
              required
            >
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={cn(
                  'w-full px-3 py-2 border rounded-md',
                  'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
                  'disabled:bg-gray-50 disabled:text-gray-500',
                  errors.password 
                    ? 'border-danger-300 focus:ring-danger-500' 
                    : 'border-gray-300'
                )}
                placeholder="••••••••"
                disabled={loading}
              />
            </FormField>

            <Button
              type="submit"
              variant="primary"
              className="w-full"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Icon name="Loader2" size={16} className="mr-2 animate-spin" />
                  Iniciando sesión...
                </>
              ) : (
                <>
                  <Icon name="LogIn" size={16} className="mr-2" />
                  Iniciar sesión
                </>
              )}
            </Button>
          </form>

          {/* Demo credentials */}
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-md">
            <Text variant="small" weight="medium" className="text-blue-800 mb-2">
              Credenciales de demostración:
            </Text>
            <Text variant="small" className="text-blue-700">
              Email: admin@todoya.com
            </Text>
            <Text variant="small" className="text-blue-700">
              Contraseña: admin123
            </Text>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Login
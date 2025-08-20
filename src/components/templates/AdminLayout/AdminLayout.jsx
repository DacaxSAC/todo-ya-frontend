import React from 'react'
import { Outlet } from 'react-router-dom'
import { Sidebar, Header } from '@organisms'
import { cn } from '@utils/cn'

const AdminLayout = ({ className, ...props }) => {
  return (
    <div 
      className={cn(
        'min-h-screen bg-secondary-50 flex',
        className
      )}
      {...props}
    >
      {/* Sidebar */}
      <Sidebar />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <Header />
        
        {/* Page Content */}
        <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
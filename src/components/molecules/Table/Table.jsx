import React from 'react'
import { Text, Icon } from '@atoms'
import { cn } from '@utils/cn'

const Table = ({ 
  columns, 
  data, 
  loading = false,
  emptyMessage = 'No hay datos disponibles',
  emptyIcon = 'Database',
  className,
  onRowClick,
  ...props 
}) => {
  if (loading) {
    return (
      <div className="w-full">
        <div className="overflow-x-auto">
          <table className={cn('w-full', className)} {...props}>
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                {columns.map((column, index) => (
                  <th key={index} className="px-6 py-3 text-left">
                    <Text variant="small" weight="medium" color="muted">
                      {column.header}
                    </Text>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...Array(5)].map((_, index) => (
                <tr key={index} className="border-b border-gray-200">
                  {columns.map((_, colIndex) => (
                    <td key={colIndex} className="px-6 py-4">
                      <div className="h-4 bg-gray-200 rounded animate-pulse" />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full">
      <div className="overflow-x-auto">
        <table className={cn('w-full', className)} {...props}>
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {columns.map((column, index) => (
                <th 
                  key={index} 
                  className={cn(
                    'px-6 py-3 text-left',
                    column.className
                  )}
                >
                  <Text variant="small" weight="medium" color="muted">
                    {column.header}
                  </Text>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.length > 0 ? (
              data.map((row, rowIndex) => (
                <tr 
                  key={rowIndex} 
                  className={cn(
                    'border-b border-gray-200',
                    onRowClick && 'hover:bg-gray-50 cursor-pointer'
                  )}
                  onClick={() => onRowClick && onRowClick(row, rowIndex)}
                >
                  {columns.map((column, colIndex) => (
                    <td 
                      key={colIndex} 
                      className={cn(
                        'px-6 py-4',
                        column.cellClassName
                      )}
                    >
                      {column.render 
                        ? column.render(row[column.accessor], row, rowIndex)
                        : row[column.accessor]
                      }
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="px-6 py-12 text-center">
                  <div className="flex flex-col items-center space-y-2">
                    <Icon name={emptyIcon} size={48} className="text-gray-400" />
                    <Text variant="body" color="muted">{emptyMessage}</Text>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Table
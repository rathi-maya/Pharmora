import React from 'react'

function AlertCard({name, batchNumber, expiryDate, quantity}) {
  return (
    <div className='flex item-center justify-between bg-(--surface) border border-(--border) rounded-lg p-4'>
        <div>
            <h3 className='font-medium text-(--text-primary)'>
                {name}
            </h3>
            <p className='text-sm text-(--text-secondary) mt-1'>
                Batch:{batchNumber}
            </p>
            <p className="text-sm text-(--text-secondary)">
          Expiry: {expiryDate}
        </p>
        </div>
        <div className='text-right'>
            <p className='text-sm font-semibold text-(--text-primary)'>
                {quantity} units
            </p>
            <span className="text-xs text-(--danger) font-medium">
          Expiring Soon
        </span>
        </div>
    </div>
  )
}

export default AlertCard
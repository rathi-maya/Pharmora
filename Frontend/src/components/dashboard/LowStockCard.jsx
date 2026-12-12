import React from 'react'

function LowStockCard({name,totalStock,minimumStock}) {
  return (
    <div className='flex item-center justify-between bg-(--surface) border border-(--borderr) rounded-lg p-4'>
        <div>
            <h3 className='font-medium text-(--text-primary)'>{name}</h3>
            <p className='text-sm text-(--text-secondary) mt-1'>
                   Minimum stock: {minimumStock}
            </p>
            
        </div>
        <div className='text-right'>
                     <p className="text-lg font-bold text-(--danger)">
  {totalStock}</p>
   <span className="text-xs text-(--danger) font-medium">
          Low Stock
        </span>
        </div>
    </div>
  )
}

export default LowStockCard
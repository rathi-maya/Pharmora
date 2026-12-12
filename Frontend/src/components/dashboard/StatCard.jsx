import React from 'react'

function StatCard({title, value, icon, color}) {
  return (
    <div className='bg-(--surface)] p-5 rounded-xl border border-(--border)]'>
        <div className='flex item-center justify-between'>
            <p className='text-sm text-(--text-secondary)'>
                  {title}
            </p>
            <div className={`p-3 rounded-lg ${color}`}>
          {icon}
        </div>
        </div>
         <h2 className="text-2xl font-bold text-(--text-primary) mt-4">
        {value}
      </h2>
    </div>
  )
}

export default StatCard
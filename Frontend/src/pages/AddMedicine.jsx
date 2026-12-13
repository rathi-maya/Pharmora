import React from 'react'

function AddMedicine() {
  return (
  
      <div className=''>
         <h1 className='text-2xl font-bold text-(--text-primary)'>Add Medicine</h1>
         <p className='mt-1 text-sm text-(--text-secondary)'>Add a new medicine to your inventory</p>
         <div className='mt-8 max-w-2xl rounded-xl border border-(--border) bg-(--surface) p-6'>
            <form action="" className='space-y-6'>
              <div>
                <label className='mb-2 block text-sm font-medici
                text-(--text-primary)'>Medicine Name</label>
                  <input
    type="text"
    placeholder="Enter medicine name"
    className="w-full rounded-lg border border-(--border) px-4 py-3 text-sm outline-none focus:border-(--primary)"
  />
              </div>
              <div>
  <label className="mb-2 block text-sm font-medium text-(--text-primary)">
    Category
  </label>

  <select
    className="w-full rounded-lg border border-(--border) bg-(--surface) px-4 py-3 text-sm outline-none focus:border-(--primary)"
  >
    <option value="">Select category</option>
    <option value="general">General</option>
    <option value="alergy">Allergy</option>
  </select>
</div>
              <div>
  <label className="mb-2 block text-sm font-medium text-(--text-primary)">
    Manufacturer
  </label>

  <input
    type="text"
    placeholder="Enter manufacturer name"
    className="w-full rounded-lg border border-(--border) px-4 py-3 text-sm outline-none focus:border-(--primary)"
  />
</div>
            </form>
         </div>
      </div>

  )
}

export default AddMedicine
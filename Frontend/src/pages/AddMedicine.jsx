import React from "react";

function AddMedicine() {
  return (
    <div className="">
      <h1 className="text-3xl font-bold text-(--text-primary)">Add Medicine</h1>
      <p className="mt-1 text-sm text-(--text-secondary)">
        Add a new medicine to your inventory
      </p>
      <div className="mt-8 max-w-2xl rounded-xl border border-(--border) bg-(--surface) p-6">
        <form action="" className="space-y-6">
          <div>
            <label
              className="mb-2 block text-sm font-medium
                text-(--text-primary)"
            >
              Medicine Name
            </label>
            <input
              type="text"
              placeholder="Enter medicine name"
              className="w-full rounded-lg border border-(--border) px-4 py-3 text-sm outline-none focus:border-(--primary)"
            />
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
          <div className="border-t border-(--border) pt-5">
            <h2 className="text-lg font-semibold text-(--text-primary)">
              Batch Details
            </h2>
            <p className="mt-1 text-sm text-(--text-secondary)">
              Enter the details of the medicine batch.
            </p>
            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="">
                <label className="mb-2 block text-sm font-medium text-(--text-primary)">
                  Batch Number
                </label>

                <input
                  type="text"
                  placeholder="Enter batch number"
                  className="w-full rounded-lg border border-(--border) px-4 py-3 text-sm outline-none focus:border-(--primary)"
                />
              </div>
              <div className="">
                <label className="mb-2 block text-sm font-medium text-(--text-primary)">
                  Quantity
                </label>

                <input
                  type="number"
                  min="0"
                  placeholder="Enter quantity"
                  className="w-full rounded-lg border border-(--border) px-4 py-3 text-sm outline-none focus:border-(--primary)"
                />
              </div>
              <div className="">
                <label className="mb-2 block text-sm font-medium text-(--text-primary)">
                  Expiry Date
                </label>

                <input
                  type="date"
                  className="w-full rounded-lg border border-(--border) px-4 py-3 text-sm outline-none focus:border-(--primary)"
                />
              </div>
              <div>
            <label className="mb-2 block text-sm font-medium text-(--text-primary)">
              Category
            </label>

            <select className="w-full rounded-lg border border-(--border) bg-(--surface) px-4 py-3 text-sm outline-none focus:border-(--primary)">
              <option value="">Select category</option>
              <option value="general">General</option>
              <option value="alergy">Allergy</option>
            </select>
          </div>
            </div>
            <div className="flex items-center gap-3 border-t border-(--border) pt-5">
  <button
    type="submit"
    className="rounded-lg bg-(--primary) px-6 py-3 text-sm font-medium text-white hover:bg-(--primary-hover)"
  >
    + Add Medicine
  </button>

  <button
    type="reset"
    className="rounded-lg border border-(--border) px-6 py-3 text-sm font-medium text-(--text-secondary) hover:bg-(--background)"
  >
    Reset
  </button>
</div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddMedicine;

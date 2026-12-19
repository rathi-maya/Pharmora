import React from "react";
import { useState } from "react";

function ImportCSV() {
  const [importType, setImportType] = useState("add");
  const [selectedFile, setSelectedFile] = useState(null);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold tracking-wider text-(--text-secondary)">
          INVENTORY
        </p>
        <h1 className="mt-2 text-2xl font-bold text-(--text-primary)">
          Import CSV
        </h1>
        <p className="mt-1 text-sm text-(--text-secondary)">
          Bulk add medicines or update existing stock using a CSV file.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div onClick={() => setImportType("add")}
className={`cursor-pointer rounded-xl border bg-(--surface) p-5 transition-colors ${
  importType === "add"
    ? "border-(--primary) bg-(--primary-soft)"
    : "border-(--border)"
}`}>
          <h2 className="font-semibold text-(--text-primary)">Add Medicines</h2>
          <p className="mt-2 text-sm text-(--text-secondary)">
            Add new medicines and their batch details in bulk using a CSV file.
          </p>
        </div>
        <div onClick={() => setImportType("update")}
className={`cursor-pointer rounded-xl border bg-(--surface) p-5 transition-colors ${
  importType === "update"
    ? "border-(--primary) bg-(--primary-soft)"
    : "border-(--border)"
}`}>
          <h2 className="font-semibold text-(--text-primary)">Update Stock</h2>
          <p className="mt-2 text-sm text-(--text-secondary)">
            Update the quantity of existing medicine batches using a CSV file.
          </p>
        </div>
      </div>
      <div className="rounded-xl border border-dashed border-(--border) bg-(--surface) p-8 text-center">
        <div className="space-y-2">
            <h2 className="text-lg font-semibold text-(--text-primary)">
                Upload CSV File
            </h2>
            <p className="text-sm text-(--text-secondary)">
                Select a CSV file from your computer to import medicine data.
            </p>
       <input
  type="file"
  accept=".csv"
  onChange={(e) => setSelectedFile(e.target.files[0])}
  className="mx-auto mt-4 block text-sm text-(--text-secondary)"
/>
           {selectedFile && (
            <div className="mt-5 rounded-lg border border-(--border) bg-(--background) p-4 text-left">
                <p> {selectedFile.name}</p>
                <p>{(selectedFile.size /1024).toFixed(2)} KB</p>
            </div>
           )}
            
        </div>
      </div>
    </div>
  );
}

export default ImportCSV;

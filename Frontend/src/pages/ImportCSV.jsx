
import React, { useRef, useState } from "react";
import Papa from "papaparse";

function ImportCSV() {
  const [importType, setImportType] = useState("sales");
  const [selectedFile, setSelectedFile] = useState(null);
  const [csvData, setCsvData] = useState([]);
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef(null);

  // CSV file handling
  const handleFile = (file) => {
    if (!file || !file.name.toLowerCase().endsWith(".csv")) {
      alert("Please select a valid CSV file.");
      return;
    }

    setSelectedFile(file);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        setCsvData(result.data);
      },
    });
  };

  // Remove selected file
  const removeFile = () => {
    setSelectedFile(null);
    setCsvData([]);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-6 bg-(--background)">

      {/* Page Header */}
      <div>
        <p className="text-sm font-semibold tracking-wider text-(--text-secondary)">
          INVENTORY
        </p>

        <h1 className="mt-2 text-2xl font-bold text-(--text-primary)">
          Import CSV
        </h1>

        <p className="mt-1 text-sm text-(--text-secondary)">
          Upload CSV files to update the sales record or bulk-add stock
        </p>
      </div>

      {/* Import Type Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

        {/* Sales Data */}
        <div
          onClick={() => {
            setImportType("sales");
            removeFile();
          }}
          className={`flex cursor-pointer items-center gap-5 rounded-2xl border p-5 transition-all ${
            importType === "sales"
              ? "border-(--primary) bg-(--primary-soft)"
              : "border-(--border) bg-(--surface) hover:border-(--primary-light)"
          }`}
        >
          <span className="text-3xl">📉</span>

          <div className="flex-1">
            <h2
              className={`font-semibold ${
                importType === "sales"
                  ? "text-(--primary)"
                  : "text-(--text-primary)"
              }`}
            >
              Sales Data
            </h2>

            <p className="mt-1 text-sm text-(--text-secondary)">
              Deduct sold quantities & log sales records
            </p>
          </div>

          {importType === "sales" && (
            <span className="text-2xl text-(--primary)">✓</span>
          )}
        </div>

        {/* Stock Data */}
        <div
          onClick={() => {
            setImportType("stock");
            removeFile();
          }}
          className={`flex cursor-pointer items-center gap-5 rounded-2xl border p-5 transition-all ${
            importType === "stock"
              ? "border-(--primary) bg-(--primary-soft)"
              : "border-(--border) bg-(--surface) hover:border-(--primary-light)"
          }`}
        >
          <span className="text-3xl">📦</span>

          <div className="flex-1">
            <h2
              className={`font-semibold ${
                importType === "stock"
                  ? "text-(--primary)"
                  : "text-(--text-primary)"
              }`}
            >
              Stock / Add Medicine
            </h2>

            <p className="mt-1 text-sm text-(--text-secondary)">
              Bulk add new medicines or update stock
            </p>
          </div>

          {importType === "stock" && (
            <span className="text-2xl text-(--primary)">✓</span>
          )}
        </div>

      </div>

      {/* Upload Card */}
      <div className="rounded-2xl border border-(--border) bg-(--surface) p-6 sm:p-8">

        {/* Card Header */}
        <div className="mb-6 flex items-center justify-between gap-3">

          <h2 className="flex items-center gap-2 text-lg font-semibold text-(--text-primary)">
            {importType === "sales"
              ? "📉 Sales Data"
              : "📦 Stock / Add Medicine"}
          </h2>

          <span className="rounded-full bg-(--primary-soft) px-4 py-1.5 text-xs font-semibold text-(--primary)">
            CSV IMPORT
          </span>

        </div>

        {/* Drag & Drop Area */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            handleFile(e.dataTransfer.files[0]);
          }}
          onClick={() => fileInputRef.current?.click()}
          className={`flex min-h-70 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed p-6 text-center transition-all ${
            isDragging
              ? "border-(--primary) bg-(--primary-soft)"
              : "border-(--border) bg-(--background) hover:border-(--primary-light)"
          }`}
        >

          <span className="mb-6 text-5xl">📂</span>

          {selectedFile ? (
            <>
              <h3 className="text-lg font-semibold text-(--text-primary)">
                {selectedFile.name}
              </h3>

              <p className="mt-2 text-sm text-(--text-secondary)">
                {(selectedFile.size / 1024).toFixed(2)} KB
              </p>

              <p className="mt-2 text-sm text-(--success)">
                {csvData.length} records detected
              </p>
            </>
          ) : (
            <>
              <h3 className="text-lg font-semibold text-(--text-primary)">
                Drop your CSV here
              </h3>

              <p className="mt-3 text-sm text-(--text-secondary)">
                or click to browse files · .csv only
              </p>
            </>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,text/csv"
            hidden
            onChange={(e) => handleFile(e.target.files[0])}
          />

        </div>

        {/* Selected File */}
        {selectedFile && (
          <div className="mt-4 flex items-center justify-between rounded-xl border border-(--border) bg-(--background) p-4">

            <div className="flex items-center gap-3">
              <span className="text-2xl">📄</span>

              <div>
                <p className="text-sm font-medium text-(--text-primary)">
                  {selectedFile.name}
                </p>

                <p className="text-xs text-(--text-secondary)">
                  {(selectedFile.size / 1024).toFixed(2)} KB
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={removeFile}
              className="text-sm font-medium text-(--danger) hover:opacity-80"
            >
              Remove
            </button>

          </div>
        )}

        {/* Divider */}
        <div className="my-6 border-t border-(--border)" />

        {/* Upload Button - UI Only */}
        <button
          type="button"
          disabled={!selectedFile}
          className="rounded-xl bg-(--primary) px-6 py-3 font-medium text-white transition hover:bg-(--primary-hover) disabled:cursor-not-allowed disabled:opacity-40"
        >
          ↑ Upload{" "}
          {importType === "sales" ? "Sales Data" : "Stock Data"}
        </button>

      </div>
    </div>
  );
}

export default ImportCSV;

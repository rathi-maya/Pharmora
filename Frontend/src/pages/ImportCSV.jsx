
import React, { useRef, useState } from "react";
import Papa from "papaparse";
import api from "../services/api"

import {
  validateHeaders,
  validateRequiredFields,
  validateQuantity,
  validateExpiryDate,
  validateMinimumStock
} from "../utils/csvValidation";

function ImportCSV() {
  const [importType, setImportType] = useState("stock");
  const [selectedFile, setSelectedFile] = useState(null);
  const [csvData, setCsvData] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [parseError, setParseError] = useState("");

  const fileInputRef = useRef(null);

  const handleFile = (file) => {
    if (!file || !file.name.toLowerCase().endsWith(".csv")) {
      setParseError("Please select a valid CSV file.");
setSelectedFile(null);
setCsvData([]);
return;
    
    }
    setParseError("");
    setSelectedFile(file);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        if(result.errors.length >0){
          setParseError("Unable to parse CSV file. Please check the file format")
 setCsvData(result.data);
          setCsvData([]);
          return;
        }
        const headers = result.meta.fields;
      
        if(
           !headers ||
  headers.length === 0 ||
  headers.some((header) => !header.trim())
        ){
          setParseError("CSV contains invalid or empy coloumn headers.");
          setCsvData([])
          return;
        }

        if(importType === "stock"){
          const headerError = validateHeaders(headers);
          const requriedFieldsError = validateRequiredFields(result.data);
          const quantityError = validateQuantity(result.data)
          const expiryDateError = validateExpiryDate(result.data)
          const minimumStockError = validateMinimumStock(result.data)
          console.log(minimumStockError)

            if(headerError){
            setParseError(headerError);
            setCsvData([]);
            return;
          }

          if(requriedFieldsError){
            setParseError(requriedFieldsError);
            setCsvData([])
            return;
          }
          
          if(quantityError){
            setParseError(quantityError);
            setCsvData([])
            return;
          }

          if(expiryDateError){
            setParseError(expiryDateError);
            setCsvData([])
            return;
          }

          if(minimumStockError){
            setParseError(minimumStockError)
            setCsvData([])
            return;
          }
  }
        setParseError("");
        const processedData = result.data.map((row)=>({
          ...row,
          "Minimum Stock": row["Minimum Stock"]?.trim() || 10
        }))
        setCsvData(processedData)
      },
    });
  };

  const handleImport = async () =>{
    try{
      const response = await api.post("/import/stock",{
        importType,
        medicines: csvData
      })

      alert(
  `${response.data.message}\n\nAdded: ${response.data.addedCount}\nUpdated: ${response.data.updatedCount}\nSkipped: ${response.data.skippedCount}`
);
    }catch(error){
      console.log("Import failed: ", error);
    }
  }

  // Remove selected file
  const removeFile = () => {
    setSelectedFile(null);
    setCsvData([]);
    setParseError("");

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
            setImportType("update");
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
             Update Data
            </h2>

            <p className="mt-1 text-sm text-(--text-secondary)">
              Deduct sold quantities & log sales records
            </p>
          </div>

          {importType === "update" && (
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
            {importType === "Update"
              ? "📉 Update Data"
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
            {parseError && (
  <p className="mt-3 text-sm text-(--danger)">
    {parseError}
  </p>
)}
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
           onClick={handleImport}
          className="rounded-xl bg-(--primary) px-6 py-3 font-medium text-white transition hover:bg-(--primary-hover) disabled:cursor-not-allowed disabled:opacity-40"
        >
          ↑ Upload{" "}
          {importType === "stock" ? "Stock Data" : "Update Data"}
        </button>

      </div>
    </div>
  );
}

export default ImportCSV;

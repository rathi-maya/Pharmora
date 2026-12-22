const processStockRows = (rows) => {
    
  const batchMap = new Map();
  const quantityMap = new Map();

  for (const row of rows) {
    const medicineName = row["Medicine Name"].trim().toLowerCase();
    const batchNumber = row["Batch Number"].trim().toLowerCase();

    const key = `${medicineName}-${batchNumber}`;

    if (!batchMap.has(key)) {
      batchMap.set(key, {
  ...row,
  "Quantity": Number(row["Quantity"])
});

      quantityMap.set(key, new Set([Number(row["Quantity"])]));
      continue;
    }

    const existingRow = batchMap.get(key);

    if (existingRow["Expiry Date"] !== row["Expiry Date"]) {
      throw new Error(
        `Conflicting expiry dates for ${row["Medicine Name"]}, batch ${row["Batch Number"]}.`
      );
    }

   const seenQuantities = quantityMap.get(key);
const currentQuantity = Number(row["Quantity"]);

if (seenQuantities.has(currentQuantity)) {
  continue;
}

existingRow["Quantity"] += currentQuantity;
seenQuantities.add(currentQuantity);
  }

  return Array.from(batchMap.values());
};

export default processStockRows;



export const requiredHeaders = [
  "Medicine Name",
  "Category",
  "Manufacturer",
  "Minimum Stock",
  "Batch Number",
  "Expiry Date",
  "Quantity"
];

export const validateHeaders =(headers)=>{
    const normalizedHeaders = headers.map((header)=>
      header.trim().toLowerCase()
    );

    const missingHeaders = requiredHeaders.filter((header)=>
    !normalizedHeaders.includes(header.toLowerCase()))

    if(missingHeaders.length>0){
        return `Missing required column : ${missingHeaders.join(", ")}`;
    }

    return "";
}

export const validateRequiredFields = (rows) =>{

     const requiredFields = [
    "Medicine Name",
    "Category",
    "Batch Number",
    "Expiry Date",
    "Quantity"
  ];

   for( const[index, row] of rows.entries()){
     for(const field of requiredFields){
        if(!row[field]?.trim()){
            return `${field} is required in row ${index + 1}.`;
        }
     }
   }
    return ""
}

export const validateQuantity = (rows) =>{
 for(const [index, row] of rows.entries()){
    const quantity = Number(row["Quantity"]);

    if(!Number.isInteger(quantity) || quantity<0){
         return `Invalid Quantity in row ${index + 1}. Enter a positive whole number.`;
    }
 }
   return "";
}

export const validateExpiryDate = (rows) =>{
    const today = new Date();
    today.setHours(0,0,0,0);

    for(const [index, row] of rows.entries()){
        const expiryDate = row["Expiry Date"]?.trim();

    if (!/^\d{4}-\d{2}-\d{2}$/.test(expiryDate)) {
      return `Invalid Expiry Date in row ${index + 1}. Use YYYY-MM-DD format.`;
    }  
    
    const [year, month, day] = expiryDate.split("-").map(Number);
    const date = new Date(year, month - 1, day);

    if(
        date.getFullYear()!==year ||
        date.getMonth()!== month-1 ||
        date.getDate()!== day
    ){
        return `Invalid Expiry Date in row ${index + 1}.`;
    }
        date.setHours(0, 0, 0, 0);
        if (date < today) {
      return `Expired medicine found in row ${index + 1}.`;
    }
    }
    return "";
}

export const validateMinimumStock = (rows) =>{
    for(const[index, row] of rows.entries()){
        const value = row["Minimum Stock"]?.trim()
          
        if(!value) continue;

        const minimumStock = Number(value);

        if(!Number.isInteger(minimumStock) || minimumStock <0){
            return `Invalid Minimum Stock in row ${index + 1}. Enter a non-negative whole number.`;
        }
    }
        return ""
}


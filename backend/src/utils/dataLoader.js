import fs from 'fs';
import path from 'path';
import Papa from 'papaparse';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let salesData = [];

export const loadSalesData = () => {
  const dataPath = path.join(__dirname, '../../data/sales_data.csv');

  if (!fs.existsSync(dataPath)) {
    console.warn('Sales data file not found. Using empty dataset.');
    return [];
  }

  console.log('Loading sales data...');
  const startTime = Date.now();

  const fileContent = fs.readFileSync(dataPath, 'utf8');

  const parsed = Papa.parse(fileContent, {
    header: true,
    skipEmptyLines: true,
    dynamicTyping: false,
    transformHeader: (header) => header.trim(),
    preview: 0
  });

  salesData = parsed.data.map((row, index) => {
    const parseNumber = (val) => {
      if (!val || val === '') return null;
      const parsed = parseFloat(val);
      return isNaN(parsed) ? null : parsed;
    };

    const parseInt = (val) => {
      if (!val || val === '') return null;
      const parsed = Number.parseInt(val, 10);
      return isNaN(parsed) ? null : parsed;
    };

    return {
      id: index + 1,
      customerId: row['Customer ID'] || row.customerId || '',
      customerName: row['Customer Name'] || row.customerName || '',
      phoneNumber: row['Phone Number'] || row.phoneNumber || '',
      gender: row['Gender'] || row.gender || '',
      age: parseInt(row['Age'] || row.age),
      customerRegion: row['Customer Region'] || row.customerRegion || '',
      customerType: row['Customer Type'] || row.customerType || '',
      productId: row['Product ID'] || row.productId || '',
      productName: row['Product Name'] || row.productName || '',
      brand: row['Brand'] || row.brand || '',
      productCategory: row['Product Category'] || row.productCategory || '',
      tags: row['Tags'] || row.tags || '',
      quantity: parseInt(row['Quantity'] || row.quantity) || 0,
      pricePerUnit: parseNumber(row['Price per Unit'] || row.pricePerUnit) || 0,
      discountPercentage: parseNumber(row['Discount Percentage'] || row.discountPercentage) || 0,
      totalAmount: parseNumber(row['Total Amount'] || row.totalAmount) || 0,
      finalAmount: parseNumber(row['Final Amount'] || row.finalAmount) || 0,
      date: row['Date'] || row.date || '',
      paymentMethod: row['Payment Method'] || row.paymentMethod || '',
      orderStatus: row['Order Status'] || row.orderStatus || '',
      deliveryType: row['Delivery Type'] || row.deliveryType || '',
      storeId: row['Store ID'] || row.storeId || '',
      storeLocation: row['Store Location'] || row.storeLocation || '',
      salespersonId: row['Salesperson ID'] || row.salespersonId || '',
      employeeName: row['Employee Name'] || row.employeeName || ''
    };
  });

  const loadTime = Date.now() - startTime;
  console.log(`Loaded ${salesData.length.toLocaleString()} sales records in ${loadTime}ms`);

  return salesData;
};

export const getSalesData = () => salesData;

export const initializeData = () => {
  try {
    loadSalesData();
  } catch (error) {
    console.error('Error loading data:', error.message);
    salesData = [];
  }
};

// ==================================================
// BACKEND: TWO WHEELER AUTOMOBILE SYSTEM
// Includes: Enquiry, Invoice, Receipt, Bikes
// Tech: Node.js + Express (Frontend will call APIs)
// ==================================================

// SETUP
// npm init -y
// npm install express cors

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// --------------------------------------------------
// SAMPLE DATA (Based on Provided Bills & Receipts)
// --------------------------------------------------

let enquiries = [
  {
    enquiryId: 108,
    dealer: 'Daksh Motors',
    brand: 'Yamaha',
    customerName: 'Ameer Doddamani',
    phone: '6360549894',
    model: 'Yamaha FZ',
    color: 'Black',
    exShowroom: 95100,
    insurance: 1003,
    roadTax: 15300,
    accessories: 5300,
    others: 1900,
    grandTotal: 125603
  }
];

let invoices = [
  {
    invoiceNo: 'DLKP/2025/001',
    date: '25-01-2025',
    dealer: 'Daksh Motors',
    customerName: 'Ameer Doddamani',
    address: 'Yellapur',
    bikeModel: 'Yamaha FZ 16 V3',
    engineNo: 'C30X2501671',
    chassisNo: 'MEIRB91LCR0028420',
    color: 'Black',
    vehicleCost: 106000,
    handling: 3000,
    extraFitting: 7500,
    insurance: 14175,
    totalAmount: 141975,
    hypothecation: 'Ankola Urban Co-op Bank, Yellapur'
  }
];

let receipts = [
  {
    receiptNo: 309,
    dealer: 'Daksh Motors',
    receivedFrom: 'Ameer Doddamani',
    amount: 128460,
    paymentMode: 'Cash',
    date: '24-03-2025',
    purpose: 'Advance payment towards bike'
  }
];

// --------------------------------------------------
// API ROUTES
// --------------------------------------------------

// Dashboard Summary
app.get('/api/dashboard', (req, res) => {
  res.json({
    totalEnquiries: enquiries.length,
    totalInvoices: invoices.length,
    totalReceipts: receipts.length,
    totalSales: invoices.reduce((sum, i) => sum + i.totalAmount, 0)
  });
});

// ---------------- ENQUIRY ----------------
app.get('/api/enquiries', (req, res) => {
  res.json(enquiries);
});

app.post('/api/enquiries', (req, res) => {
  enquiries.push(req.body);
  res.json({ message: 'Enquiry added successfully' });
});

// ---------------- INVOICE ----------------
app.get('/api/invoices', (req, res) => {
  res.json(invoices);
});

app.post('/api/invoices', (req, res) => {
  invoices.push(req.body);
  res.json({ message: 'Invoice created successfully' });
});

// ---------------- RECEIPT ----------------
app.get('/api/receipts', (req, res) => {
  res.json(receipts);
});

app.post('/api/receipts', (req, res) => {
  receipts.push(req.body);
  res.json({ message: 'Receipt saved successfully' });
});

// ---------------- EMI ----------------
app.post('/api/emi', (req, res) => {
  const { price, downPayment, months } = req.body;
  if (!price || !months) {
    return res.status(400).json({ error: 'Invalid data' });
  }
  const emi = (price - (downPayment || 0)) / months;
  res.json({ monthlyEMI: emi.toFixed(2) });
});

// --------------------------------------------------
// START SERVER
// --------------------------------------------------
app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});

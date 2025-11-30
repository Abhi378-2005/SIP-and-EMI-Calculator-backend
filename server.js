require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// --- SIP Endpoint ---
app.post('/calculate-sip', (req, res) => {
    const { monthlyInvestment, annualRate, years } = req.body;

    const i = annualRate / 12 / 100;
    const n = years * 12;

    const investedAmount = monthlyInvestment * n;
    let totalValue = monthlyInvestment * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
    
    totalValue = Math.round(totalValue * 100) / 100;
    const estimatedReturns = Math.round((totalValue - investedAmount) * 100) / 100;

    res.json({
        investedAmount,
        estimatedReturns,
        totalValue
    });
});

// --- EMI Endpoint ---
app.post('/calculate-emi', (req, res) => {
    const { loanAmount, annualRate, years } = req.body;

    const r = annualRate / 12 / 100;
    const n = years * 12;

    let emi = loanAmount * r * (Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1));
    
    emi = Math.round(emi);
    const totalAmount = emi * n;
    const totalInterest = totalAmount - loanAmount;

    res.json({
        emi,
        totalInterest,
        totalAmount
    });
});

// --- Server Start ---
// This safely checks for the .env port OR uses 5000
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
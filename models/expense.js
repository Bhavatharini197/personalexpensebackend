const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema(
    {
        title: { type: String, required: true, trim: true },
        amount: { type: Number, required: true },
        category: { type: String, required: true },
        date: { type: Date, required: true },
        description: { type: String, default: '' }
    },
    { timestamps: true }
);

module.exports = mongoose.model('Expense', expenseSchema);

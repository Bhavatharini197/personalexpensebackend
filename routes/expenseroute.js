const express = require('express');
const router = express.Router();
const Expense = require('../models/expense');


router.post('/', async (req, res) => {
    try {
        const newExpense = new Expense(req.body);
        const savedExpense = await newExpense.save();
        res.status(201).json({ message: 'Expense added successfully', expense: savedExpense });
    } catch (error) {
        res.status(500).json({ message: 'Error adding expense', error: error.message });
    }
});


router.get('/', async (req, res) => {
    try {
        const expenses = await Expense.find().sort({ date: -1 });
        res.status(200).json(expenses);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching expenses', error: error.message });
    }
});


router.get('/summary', async (req, res) => {
    try {
        const expenses = await Expense.find();
        const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
        const totalTransactions = expenses.length;
        const highestExpense = expenses.length > 0 ? Math.max(...expenses.map(e => e.amount)) : 0;

        const categorySummary = {};
        expenses.forEach(e => {
            categorySummary[e.category] = (categorySummary[e.category] || 0) + e.amount;
        });

        const recentTransactions = [...expenses]
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 5);

        res.status(200).json({
            totalExpenses,
            totalTransactions,
            highestExpense,
            categorySummary,
            recentTransactions
        });
    } catch (error) {
        res.status(500).json({ message: 'Error generating summary', error: error.message });
    }
});


router.get('/:id', async (req, res) => {
    try {
        const expense = await Expense.findById(req.params.id);
        if (!expense) return res.status(404).json({ message: 'Expense not found' });
        res.status(200).json(expense);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching expense', error: error.message });
    }
});


router.put('/:id', async (req, res) => {
    try {
        const updatedExpense = await Expense.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!updatedExpense) return res.status(404).json({ message: 'Expense not found' });
        res.status(200).json({ message: 'Expense updated successfully', expense: updatedExpense });
    } catch (error) {
        res.status(500).json({ message: 'Error updating expense', error: error.message });
    }
});


router.delete('/:id', async (req, res) => {
    try {
        const deletedExpense = await Expense.findByIdAndDelete(req.params.id);
        if (!deletedExpense) return res.status(404).json({ message: 'Expense not found' });
        res.status(200).json({ message: 'Expense deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting expense', error: error.message });
    }
});

module.exports = router;
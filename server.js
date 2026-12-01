const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const expenseRoutes = require('./routes/expenseroute');

require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
    res.send('Personal Expense Tracker is Running!');
});


app.use('/api/expenses', expenseRoutes);

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log('MongoDB Connected Successfully!');

        app.listen(5000, () => {
            console.log('Server running on port 5000');
        });

    } catch (error) {
        console.log('MongoDB Error:', error.message);
    }
}

connectDB();
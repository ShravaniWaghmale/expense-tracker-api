const { randomUUID } = require("crypto");
const { readExpenses, writeExpenses } = require("../utils/fileHelper");

// Add Expense
const addExpense = async (req, res) => {
    try {
        const { title, amount, category, date } = req.body;

        if (
            !title ||
            title.trim() === "" ||
            !category ||
            category.trim() === "" ||
            !date ||
            amount === undefined ||
            amount <= 0
        ) {
            return res.status(400).json({
                message:
                    "Title, category and date are required. Amount must be greater than 0."
            });
        }

        const expenses = await readExpenses();

        const newExpense = {
            id: randomUUID(),
            title,
            amount: Number(amount),
            category,
            date
        };

        expenses.push(newExpense);

        await writeExpenses(expenses);

        res.status(201).json(newExpense);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// View Expenses
const getExpenses = async (req, res) => {
    try {
        const expenses = await readExpenses();

        const { category } = req.query;

        if (category) {
            const filtered = expenses.filter(
                expense =>
                    expense.category.toLowerCase() === category.toLowerCase()
            );

            return res.json(filtered);
        }

        res.json(expenses);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Total Expenses
const getTotalExpenses = async (req, res) => {
    try {
        const expenses = await readExpenses();

        const { category } = req.query;

        let filteredExpenses = expenses;

        if (category) {
            filteredExpenses = expenses.filter(
                expense =>
                    expense.category.toLowerCase() === category.toLowerCase()
            );
        }

        const total = filteredExpenses.reduce(
            (sum, expense) => sum + expense.amount,
            0
        );

        res.json({
            category: category || "All",
            total
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Delete Expense
const deleteExpense = async (req, res) => {
    try {
        const { id } = req.params;

        const expenses = await readExpenses();

        const updatedExpenses = expenses.filter(
            expense => expense.id !== id
        );

        if (updatedExpenses.length === expenses.length) {
            return res.status(404).json({
                message: "Expense not found."
            });
        }

        await writeExpenses(updatedExpenses);

        res.json({
            message: "Expense deleted successfully."
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    addExpense,
    getExpenses,
    getTotalExpenses,
    deleteExpense
};
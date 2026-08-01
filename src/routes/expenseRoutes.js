const express = require("express");

const router = express.Router();

const {
    addExpense,
    getExpenses,
    getTotalExpenses,
    deleteExpense
} = require("../controllers/expenseController");

router.post("/", addExpense);

router.get("/", getExpenses);

router.get("/total", getTotalExpenses);

router.delete("/:id", deleteExpense);

module.exports = router;
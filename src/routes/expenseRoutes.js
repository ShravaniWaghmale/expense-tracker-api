/**
 * @swagger
 * /expenses:
 *   post:
 *     summary: Add a new expense
 *     tags:
 *       - Expenses
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               amount:
 *                 type: number
 *               category:
 *                 type: string
 *               date:
 *                 type: string
 *     responses:
 *       201:
 *         description: Expense created successfully
 */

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

/**
 * @swagger
 * /expenses/total:
 *   get:
 *     summary: Calculate total expenses
 *     tags:
 *       - Expenses
 *     responses:
 *       200:
 *         description: Total amount
 */
router.get("/total", getTotalExpenses);


/**
 * @swagger
 * /expenses/{id}:
 *   delete:
 *     summary: Delete an expense
 *     tags:
 *       - Expenses
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Expense deleted successfully
 */
router.delete("/:id", deleteExpense);

module.exports = router;
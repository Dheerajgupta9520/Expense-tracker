const express = require('express');
const {
    addExpense,
    getAllExpense,
    deleteExpense,
    downloadExpenseExcel
}= require('../controllers/expenseController');
const {protect}= require('../middleware/authMiddleware');

const router = express.Router();

router.post('/add', protect, addExpense);
router.get('/downloadexcel', protect, downloadExpenseExcel);
router.get('/gets', protect, getAllExpense);
router.delete('/:id', protect, deleteExpense);


module.exports = router;
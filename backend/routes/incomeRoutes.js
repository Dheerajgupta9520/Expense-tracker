const express = require('express');
const {
    addIncome,
    getAllIncome,
    deleteIncome,
    downloadIncomeExcel
}= require('../controllers/incomeController');
const {protect}= require('../middleware/authMiddleware');

const router = express.Router();

router.post('/add', protect, addIncome);
router.get('/downloadexcel', protect, downloadIncomeExcel);
router.get('/gets', protect, getAllIncome);
router.delete('/:id', protect, deleteIncome);


module.exports = router;


// const str = "ayush";
// str.split('').reverse().join(''); // Fixed typo from 'jion' to 'join'
// console.log(str);
const XLSX = require("xlsx");
const Expense = require("../models/Expense");



//Add expense
exports.addExpense = async (req, res) => {
    const userId = req.user.id;

    try{
        const {icon, category, amount, date} = req.body;

        //Validation
        if(!category || !amount || !date){
            return res.status(400).json({message: 'Please provide all required fields'});
        }
        const newExpense = new Expense({
            userId,
            icon,
            category,
            amount,
            date: new Date(date),
        });
        await newExpense.save();
        res.status(201).json(newExpense);
    } catch (error) {
        res.status(500).json({message: 'Server error'});      
    }
}
//get all expense
exports.getAllExpense = async (req, res) => {
    const userId= req.user.id;
    try{
        const expense= await Expense.find({userId}).sort({date: -1});
        res.json(expense)
    }catch (error) {
        res.status(500).json({message: 'Server error'});
    }
}
//Delete expense
exports.deleteExpense = async (req, res) => {
    const userId= req.user.id;
    try{
        await Expense.findOneAndDelete(req.params.id);
        res.json({message: 'Expense deleted successfully'});
    }catch (error){
        res.status(500).json({message: 'Server error'});
    }
}
//Download expense in Excel file
exports.downloadExpenseExcel = async (req, res) => {
    const userId= req.user.id;
    try{
        const expense= await Expense.find({userId}).sort({date: -1});

        //Generate Excel file
        const data= expense.map((item)=>({
            Source: item.category,
            Amount: item.amount,
            Date: item.date
            
        }));
        const wb= XLSX.utils.book_new();
        const ws= XLSX.utils.json_to_sheet(data);
        XLSX.utils.book_append_sheet(wb, ws, 'Expenses');
        XLSX.writeFile(wb, 'expenses.xlsx');
        res.download('expenses.xlsx');
    }catch (error){
        res.status(500).json({message: 'Server error'});
    }

}
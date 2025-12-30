const XLSX = require("xlsx");
const Income = require("../models/Income");



//Add income
exports.addIncome = async (req, res) => {
    const userId = req.user.id;

    try{
        const {icon, source, amount, date} = req.body;

        //Validation
        if(!source || !amount || !date){
            return res.status(400).json({message: 'Please provide all required fields'});
        }
        const newIncome = new Income({
            userId,
            icon,
            source,
            amount,
            date: new Date(date),
        });
        await newIncome.save();
        res.status(201).json(newIncome);
    } catch (error) {
        res.status(500).json({message: 'Server error'});      
    }
}
//get all income
exports.getAllIncome = async (req, res) => {
    const userId= req.user.id;
    try{
        const income= await Income.find({userId}).sort({date: -1});
        red.json(income)
    }catch (error) {
        res.status(500).json({message: 'Server error'});
    }
}
//Delete income
exports.deleteIncome = async (req, res) => {
    const userId= req.user.id;
    try{
        await Income.findOneAndDelete(req.params.id);
        res.json({message: 'Income deleted successfully'});
    }catch (error){
        res.status(500).json({message: 'Server error'});
    }
}
//Download income in Excel file
exports.downloadIncomeExcel = async (req, res) => {
    const userId= req.user.id;
    try{
        const income= await Income.find({userId}).sort({date: -1});

        //Generate Excel file
        const data= income.map((item)=>({
            Source: item.source,
            Amount: item.amount,
            Date: item.date
            
        }));
        const wb= XLSX.utils.book_new();
        const ws= XLSX.utils.json_to_sheet(data);
        XLSX.utils.book_append_sheet(wb, ws, 'Income');
        XLSX.writeFile(wb, 'income.xlsx');
        res.download('income.xlsx');
    }catch (error){
        res.status(500).json({message: 'Server error'});
    }

}
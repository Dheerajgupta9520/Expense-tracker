const Income = require('../models/Income');
const Expense = require('../models/Expense');

const {isValidObjectId, types}= require('mongoose');

//Get dashboard data
exports.getDashboardData = async (req, res) => {
    try{
        const userId= req.user.id;
        const userObjectId = new Types.ObjectId(string(userId))

        //Fetch total income
        const totalIncome= await Income.aggregate([
            {$match: {userId: userObjectId}},
            {$group: {_id: null, total: {$sum: '$amount'}}}
        ])

        console.log("Total Income:", {totalIncome, userId: isValidObjectId(userId)});

        //Fetch total expense
        const totalExpense= await Expense.aggregate([
            {$match: {userId: userObjectId}},
            {$group: {_id: null, total: {$sum: '$amount'}}}
        ])
        
        //Get income transactions in the last 60 days
        const last60DaysTransactions= await Income.find({
            userId,
            date:{ $gte:new Date(Date.now()- 60*24*60*60*1000)}
        }).sort({date: -1});
        

        //Get total income for the last 60 days
        const incomeLast60Days = last60DaysTransactions.reduce((acc, transaction) => acc + transaction.amount, 0);

        //Get expense transactions in the last 30 days
        const last30DaysExpenseTransactions= await Expense.find({
            userId,
            date:{ $gte:new Date(Date.now()- 30*24*60*60*1000)}
        }).sort({date: -1});
        
        // Get total expense for the last 30 days
        const expenseLast30Days = last30DaysTransactions.reduce((acc, transaction) => acc + transaction.amount, 0);

        // Alst 5 transaction for income + expense

        const lastTransactions= [
            ...(await Income.find({userId}).sort({date: -1}).limit(5)).map((txn)=>({...txn.toObject(), type: "income",})),
            ...(await Expense.find({userId}).sort({date: -1}).limit(5)).map((txn)=>({...txn.toObject(), type: "expense",})),
        ].sort((a,b)=> b.date - a.date)  // sort latest first
        
        res.json({
            totalBalance: (totalIncome[0]?.total || 0)- (totalExpense[0]?.total || 0),
            totalIncome: totalIncome[0]?.total || 0,
            totalExpense: totalExpense[0]?.total || 0,
            last30DaysExpenses:{
                total: expenseLast30Days,
                transactions: last30DaysExpenseTransactions,

            },
            last60DaysIncomes:{
                total: incomeLast60Days,
                transactions: last60DaysTransactions,
            },
            recentTransactions: lastTransactions,
        })
    }
    catch(err){
        console.error("Error fetching dashboard data:", err);
        res.status(500).json({message: "Server Error"});
    }
}
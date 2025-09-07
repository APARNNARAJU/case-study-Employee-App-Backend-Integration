const mongoose=require('mongoose');
const employeeSchema=mongoose.Schema({
    EmployeeName:String,
    EmployeeDesignation:String,
    EmployeeLocation:String,
    Salary:Number
})
const employeeModel=mongoose.model('employee',employeeSchema);//mongoose.model is a keyword
module.exports=employeeModel;
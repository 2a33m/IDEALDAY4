const mongoose= require('mongoose')

var schema=mongoose.Schema({
    name:String,
    age:Number,
    dept:String,
    salary:Number
})

var employeeModel=mongoose.model("EmployeeAppIdeal",schema)
module.exports=employeeModel
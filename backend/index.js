//importing
const express=require("express")
require("./connection")
var empModel=require("./model/employee")
var cors = require('cors')

//initialise
const app = express()

//midd
app.use(express.json())
app.use(cors())

//api ctreation
app.get('/', (req, res) => {
  res.send('Hello World')
})
app.get('/trial', (req, res) => {
  res.send('this is a trial message')
})

//add api
app.post("/add",async(req,res)=>{
    await empModel(req.body).save()
    res.send("data added")
}
    )
    
    //view api
    app.get("/view",async(req,res)=>{
   var data= await empModel.find()
    res.send(data)
    }
    )

    //delete api
     app.delete("/remove/:id",async(req,res)=>{
   await empModel.findByIdAndDelete(req.params.id)
    res.send("data deleted")
    }
    )

    //update api
     app.put("/edit/:id",async(req,res)=>{
   await empModel.findByIdAndUpdate(req.params.id,req.body)
    res.send("data updated")
    }
    )

//port setting
app.listen(3000,()=>{
    console.log("port is running")
    
})
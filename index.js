const express=require('express');
const app=express();
const mongoose= require('mongoose');
//
//connect to db
 
//i think i forgot url mongodb://localhost:27017/myDatabaseabs this
// error in code 
// we cant help you with this you can take reference from google to solve it okk maam
// Open google here and take reference okk i am trying 
const connectdb=async ()=>{
  await mongoose.connect('mongodb+srv://Harsh_Trivedi:Harsh_TrivediNDK@cluster1.n8f7ame.mongodb.net/Mytask',{
    useNewUrlParser:true,
    useUnifiedTopology:true
  })
  .then(()=>{
    console.log("db connected")
  })

.catch((err)=>{
 console.log("something went wrong",err)
})
}

connectdb();

const Router =require('./Routers/AllRoutes');

app.use(express.json());
app.use('/',Router);



app.listen(3000,()=>{
  console.log('server is running in port 3000')
})
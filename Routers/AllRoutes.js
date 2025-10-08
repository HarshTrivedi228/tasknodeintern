const express=require('express');
const Router=express.Router();
const User=require('../Modeles/user');
const City=require('../Modeles/city');


Router.post('/postRoute',async (req,res)=>{
  const {cityName}=req.body;
   try {
     if(!cityName){
      return res.status(400).json({
        success:false,
        message:"Please enter the city name"
      })
     }

      const checkexistcity=await City.findOne({cityName});

      if(checkexistcity){
       return res.status(500).json({
              success:false,
        message:"City already exist"
        })
      }

     const newCity=await City.create({cityName});
     if(newCity){
    return  res.status(201).json({
        success:true,
        message:"City has saved",
        cityName:newCity
      })
     }
   } catch (error) {
      return res.status(400).json({
        message:"Something went wrong",
        error:error.message
       })
   }
})

Router.get('/getRoute',async (req,res)=>{
  const Allcity= await City.find();

  try {
      if(!Allcity){
       return res.status(400).json({
          success:false,
           message:"There is no any city "
        })
      }
      else{
        return res.status(200).json({
            success:true,
            data:Allcity
        })
      }
  } catch (error) {
      
     return res.status(400).json({
        message:"Something went wrong",
        error:error.message
       })
  }
})

//3rd task

//fetch the api

Router.get('/fetchApi',async (req,res)=>{
   try {
       const response=await fetch(' https://api.binance.com/api/v1/time');

       const data=await response.json();
       console.log("The data Of Api",data);
      return res.json({
        data:data
       })
   } catch (error) {
     return res.status(400).json({
        message:"Something went wrong",
        error:error.message
       })
   }
});


//4th task
//push user

Router.post('/Alluser',async (req,res)=>{
  const{Name,city,contact}=req.body;
    try {
      if(!Name || !city || !contact){
        return res.status(400).json({
          success:false,
          message:"please enter the correct detail and all detail"
        })
      } 

      const user=await User.create({
         Name,
         city,
         contact
      })

      return res.status(201).json({
          message:"User successfully created",
          success:true,
          data:user
      })
    } catch (error) {
        return res.status(500).json({
  message:"something went wrong",
   error:error, 
        })
    }
})

// GET API with User List Route

Router.get('/UserList',async (req,res)=>{
   
   const AllUser= await User.find();
     console.log(AllUser);
  try {
      if(!AllUser){
       return res.status(400).json({
          success:false,
           message:"There is no any User "
        })
      }
      else{
        return res.status(200).json({
            success:true,
            data:AllUser
        })
      }
  } catch (error) {
      
     return res.status(400).json({
        message:"Something went wrong",
        error:error.message
       })
  }
})

// step 6-->

// PATCH/ POST API with User Modify Route

Router.put('/updateUser/:id',async (req,res)=>{
  const id=req.params.id;
  const {Name,city,contact}=req.body;
  const checkUser= await User.findOne(id);

  if(!checkUser){
    return res.json({
      message:"User not present",
      success:false
    })
  }
  try {
    const updatedUser=await User.findByIdAndUpdate(id,{
Name,city,contact
  })

  if(!updatedUser){
     return res.status(500).json({
         message:"Something went wrong",
         succcess:false
     }) 
  }
  res.status(200).json({
    success:true,
    Data:updatedUser
  })
  } catch (error) {
      res.status(400).json({
        message:"Something went wrong",
        success:false,
      })
  }
})

module.exports=Router;

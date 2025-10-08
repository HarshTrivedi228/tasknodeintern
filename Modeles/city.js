const mongoose=require('mongoose');

const citySchema=new mongoose.Schema({
  cityName:{
    type:String,
    required:true,
    unique:true
  }
})

const City=mongoose.model('CityName',citySchema);

module.exports=City;
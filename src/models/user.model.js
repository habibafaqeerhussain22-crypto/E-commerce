import mongoose from "mongoose";


const userSchema = new mongoose.Schema({

   username :{
    type : String,
    unique : true,
    require :true
   },
   
    Password : {
    type : strirg,
    require :[true, "Password is required"]
   },
   
   email :{
    type : String,
    unique : true,
    require :true
   },
   
   login :{
    require :true,
   },
},
   
{ timestamps: true });



export const User = mongoose.model ("User",userSchema)
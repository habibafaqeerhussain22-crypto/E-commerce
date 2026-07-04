import mongoose from "mongoose";


const categorySchema = new mongoose.Schema({

   name :{
    type : String,
    require :true,
    lowercase: true
   },   
 

   categoryImage: {
    type: String, // Yahan  cloud/Cloudinary ka URL aayega
    required: true
}
},

{ timestamps: true });



export const category  = mongoose.model ("category",productSchema)
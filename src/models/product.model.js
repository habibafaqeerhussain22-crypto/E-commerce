import mongoose from "mongoose";


const productSchema = new mongoose.Schema({

   name :{
    type : String,
    require :true,
    lowercase: true
   },
   
    price : {
    type : number,
    require :true,
    default: 0

   },
   
   quantity :{
    type : number,
    require :true,
    default: 0
   },
   
   productImage :{
    type : String,
    require :true,
   },

   category: {
    type: mongoose.Schema.Types.ObjectId, // Yeh category ki unique id ko store karega
    ref: "Category",                      // Yeh batayega ke kis model se jorna hai (Category model se)
    required: true
}
},
   
{ timestamps: true });



export const product  = mongoose.model ("product",productSchema)
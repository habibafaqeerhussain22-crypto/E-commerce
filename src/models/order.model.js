import mongoose from "mongoose";


const orderSchema = new mongoose.Schema({

   customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    
     orderItems: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product",
                required: true
            },
            quantity: {
                type: Number,
                required: true,
                default: 1
            }
        }
    ],
    
     // 4. Order Status (Enum means securtiy guard )
    status: {
        type: String,
        required: true,
        enum: ["PENDING", "SHIPPED", "DELIVERED", "CANCELLED"],
        default: "PENDING" // Shuru mein order pending hi hoga
    },

    totalPrice : {
    type : number,
    require :true,
    default: 0

   },
   
   address :{
    type : String,
    require :true
   },
   
   
},
   
{ timestamps: true });



export const order  = mongoose.model ("order", orderSchema )
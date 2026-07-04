import  Mongoose  from "mongoose";
import { DB_NAME } from "../constants";




const connectdb = async () =>{
    try{
        // Yahan mongoose ko connect karenge aur URL ke sath DB ka naam jorenge
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
        console.log(`\n MongoDB connected !! DB HOST: ${connectionInstance.connection.host}`);
    } catch (error) {
        console.log("MONGODB connection FAILED: ", error);
        process.exit(1); // Yeh current Node.js process ko rok deta hai kyunki DB ke bina app nahi chal sakti
    }
}

export default connectDB;
    

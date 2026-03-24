import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectToDB = async() => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("Connected to mongoDB")
    } catch(err) {
        console.log(`error:${err}`);
    }
}

export default connectToDB;
import mongoose from "mongoose";

const MONGODB__URL = process.env.MONGODB_URL

let isConnected = false;
export default async function dbConnect() {

    if (isConnected){
        console.log("MongoDB is already connected")
        return
    }
    try {
        const db = await mongoose.connect(MONGODB__URL)
        isConnected = db.connections[0].readyState === 1 ;
        console.log("Connected to MongoDB ", db)
        
    } catch (error) {
                console.log("Failed to connect to MongoDB :", error)
                throw error

    }
}
import mongoose from "mongoose";
import { DB_NAME } from "../constants";
const connectDB = async () => {
    try {
        const connecctionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/ ${DB_NAME}`)
        console.log(`\n Mong DB connected  DBHost:${connecctionInstance.Connection.host}`)
    }
    catch (error) {
        console.log("Mongo Db connection error ", error)
        process.exit(1); //These are the actually the codes that are present and are already defined each code representing the unique condition when to stop 

    }
}
export default connectDB //In this function we have made all the procedures to connect a database and hence at the lat exporting it 

// ABB yahan se uthake main index.js mein rakhna hai ...wahan par import karwana hai
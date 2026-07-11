import mongoose from "mongoose"
import { DB_NAME } from "./constants.js"
import "dotenv/config";



import app from "./app.js"   // 🔥 IMPORTANT — apna actual app (jisme routes hain) yahan import kiya


/* POINTS TO REMEMBER :-
1. Kabhi bhi database ko ek hi line se call nahi karna — not a good approach 
2. Always wrap the database in try catch block because database ko call karne mein error aa sakte hain
3. Database se data aane mein hamesha time lagta hai — isliye always use async await 
*/

(async () => {
    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)

        console.log("✅ Database connected successfully")
        // jab database connect hota hai tab database ka naam bhi dena hota hai

        app.on("error", (error) => {  // 🔥 space hata diya "error " → "error"
            // agar database connect ho gaya but app se connection mein issue aaye
            console.log("Express app is not being able to talk to the server ", error)
            throw error
        })

        app.listen(process.env.PORT || 8000, () => {
            console.log("APP is listening on the port ", process.env.PORT || 8000)
        })

    } catch (error) {
        console.error("While connecting to database this error occurred: ", error)
        process.exit(1)   // 🔥 better way to stop server
    }
})()



// HERE THE CODE IS THAT WILL BE RUNNING FROM MAKING THE SEPARATE connectDB() FUNCTION IN INDEX.JS

/*
ConnectDB().then(() => {
    app.listen(process.env.PORT)
}).catch((error) => {
    console.log("There is some error connecting in the database ", error)
})
*/
import express, { urlencoded } from "express"
import cookieParser from "cookie-parser"
import cors from "cors"
import router from "./routes/user.routes.js";

const app = express();

app.use(cors({  // yeh cors apne mein hii ek object hai 
    origin: process.env.CORS_ORIGIN,  // yeh enviornment mein hi likhdena hai ki kahan se uthani hai request 
    Credential: true
}))

app.use(express.json({
    limit: "16Kb"
}))   // Because if the data comes through in the json form then we use this 


app.use(urlencoded({
    extended: true,
    limit: "16Kb" // Because jab bhi data url se data uthayega toh alag alag tarike se ho sakta hai therefore taking methos that has it 
}))

app.use(express.static("public"))  // koi bhi static cheez rakn=hne ke liye we use this that is public folder like that is pdf or something etc.

app.use(cookieParser()) // To save the cookies securely in the browser of the user 

//2nd part that is making controller and using it here will now be done here

app.use("/api/v1/users", router) //Standardized way use in production as well  

//hence it will make the api like  - https://localhost:8000/user/register
///register user.rotes waali file se 



export default app
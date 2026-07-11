import { Router } from "express";
import registerUser from "../controllers/user.controller.js";
import loginUser from "../controllers/user.controller.js";
import logoutUser from "../controllers/user.controller.js";
import verifyJWT from "../middleware/auth.middleware.js"
import changePassword from ""


import { upload } from "../middleware/multer.middleware.js";//export as default hua hai toh kisi bhi name se kar sakte hain usse upload 
console.log("This is a user routes working ");

const router = Router();
router.route("/register").post(upload.fields([{
    name: "avatar",
    maxCount: 1
},
{
    name: "coverimage",
    maxCount: 1

}]), registerUser); //file uploading we will be using as middleware that 
//register user se pehle milke jana




//hence it will make the api like  - http://localhost:8000/user/register
//user app.js waali file se

router.route("/login").post(loginUser)

router.route("/logout").post(verifyJWT, logoutUser)
//here is the use of next as next tells ki kisko pehle run karvana hai 

router.route("/refresh-token").post(refrehAccessToken)

//Adding the routes for all the update controllers that we made 
// make sure that the update controller will be working after 
//checking the user is logged in by first running verify jwt and after that only it will run 

router.route("/change-password").post(verifyJWT, changePassword)

//patch refers to that update not all the details just only the particulars only 

router.route("/update-account-details").patch(verifyJWT, updateaccountDetails)

router.route('/get-user').get(verifyJWT, getCurrentUser)

//File uploading routes- avatar and cover image 

router.route('/update-avatar-image').patch(verifyJWT, upload.single("avatar"), avatarUpdate)

// patch - not everything update , 
//single - only one file will come 

router.route("/update-cover-image").patch(verifyJWT, upload.single("coverimage"), updateCoverImage)

router.route("/c/:username").get(verifyJWT, userChannelProfile)

router.route("/c/:username").get(verifyJWT, getWatchHistory)





export default router;
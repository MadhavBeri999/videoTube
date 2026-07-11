import asyncHandler from "../utils/asyncHandler.js";
import APIError from "../utils/ApiError.js";
import { user, user, user } from "../models/users.models.js";//actually there it is exported as const  therfore we can not  use it here by any name here
import { JsonWebTokenError } from "jsonwebtoken";
import upload from "../utils/cloudinary.js";//actually there it is exported as default therfore we can use by any name here

import Apiresponse from "../utils/ApiResponse.js";
import uploadOnCloudinary from "../utils/cloudinary.js";
import { Mongoose } from "mongoose";

const generateAccessAndRefreshToken = async (userId) => {
    //Sabse pehle user ka accees lena padega
    const user = await User.findById(userId)
    const refreshToken = user.generateRefreshToken()
    const accessToken = user.generateAccessToken()
    user.refreshToken = refreshToken;

    //Now refresh token ko save bhi karana hai 
    await User.save({ validateBeforeSave: false }) //Because datbase ka option hai therefore save karado

    //now returning down the accessToken and refreshToken

    return (accessToken, refreshToken)
}


const registerUser = asyncHandler(async (req, res) => {
    // This was just checking that our api is working or not just a small test case that we tried
    // res.status(200).json({
    //     message: "OK"
    // })

    //From here full backend thinking will now be there step by step all these function are need to be done in this controller  :-

    //STEP BY STEP Procedure for Registering the user :-

    //1.Getting user detail from frontend 

    //2.Validation lagana hai ki koi field empty toh nahi send kardi 

    //3.Check if the user exsists from database (hint hamara user model that we built through mongoose always make database calls whenever needed)

    //4.Check for images

    //5.check for avatar

    //6.upload them to cloudinary  && reteriving the url link as well && then checking that they are uploaded on cloudinary or not 

    //7.Making of user object and entry marvadoo database mein 

    //8.remove the password and refersh token from it very important 

    //9.chceck that user has entered tha database 

    //10.return the response 

    //Execution starts frome here 


    //Step 1 taking the user details from frontend 
    const { fullname, username, email, password } = req.body//Decrypting all the things that we will be taking 
    console.log(email);//input can easily be taken from req.body();

    //Step 2 validating the data that we got by using some function and if condition in as array 

    if ([fullname, username, email, password].some((field) =>
        field?.trim() === "")
    ) {
        throw new APIError(409, "Pls fill all the fields ")
    }

    //Step 3 making that user exsists in dtabase or not (Jab bhi database access karna hai to usee  usern model that we have made with mongoose)




    const registerdUser = await user.findOne({
        //VERY IMPOORTANT WHILE TESTING AN ERROR POPPED UP SO ALWAYS USE WAIT IN ACCOEDANCE TO USING THE 
        //JAB BHI DATABASE KO ACCESS KARNA HAI YAA TON DATABASE SKA KUCH BHI KAAM HAI 

        //this is the way of finding user it is a mongodb query  
        $or: [{ username }, { email }]     //any one of these two fields if found in data then return yes user exsists
        //remenber to pass the fields as object 
    })
    if (registerdUser) {
        throw new APIError(409, "A user with the same username or email already exsists in database")
    }

    //Step 4 for checking the images and avatar 

    const avatarLocalPath = req.files?.avatar?.[0]?.path
    //since the middleware is made with the help of using multer therfore it gives us many options alongside like .file , .path 

    //OPTIONAL CHECK FOR THE CHECKING of the cover image 
    let coverImageLocalPath;
    if (req.files && Array.isArray(req.files.coverImage) && req.files.coverImage.length > 0) { coverImageLocalPath = req.files?.coverImage[0].path }

    const coverimageLocalpath = req.files?.coverimage?.[0]?.path
    // [0] actually this refers to the first property and consists of multiple things and from all of then we just need the path 

    //Checking toh yahan se shuru honi hai 
    console.log(req.files);
    console.log(req.files?.avatar);

    if (!avatarLocalPath) {
        throw new APIError(409, "Pls provide an avatar as this is a required field ")
    }

    //*** We will not check by if condition for the coverimage as it is not a required field 

    //Step 5 uloading them to cloudinary as we have already a prebuilt functio present therefor using that 

    const avatar = await upload(avatarLocalPath) //uploading the files take time 

    const coverimage = await (upload(coverimageLocalpath)) // if exsisits then upload karne ke liye time toh chaiye hai 

    //Now check ki cloudinary par upload ho chuki hai ?

    if (!avatar) {
        throw new APIError(409, "Pls provide an avatar as this is a required field ")
    }

    //Step -7 mein entry maardo database mein

    //*** Whenever datbase ki baat always use the user schem to make 

    const entry = await user.create({
        email: email,
        fullname: fullname,
        username: username,
        avatar: avatar.url,
        password: password, //** avatar ko database mein as string  = only url rakhni hai 
        coverimage: coverimage?.url || ""  // coverimage hai toh okay or else we can left the field as empty also because it is not required 

    })

    const createdUser = await user.findById(entry._id).select("-password -refreshToken");//Because jab bhi database mein kucg bhi jayega toh uski _id banati hai ...
    //aur uski _id se we will be confirming ki voh aaya hai yaan nahi ?


    // Step 9 Removing the password and  so that it not comes in response but yes saved in database 

    //yeh waala syntax is wierd but yes needs to be remembered



    if (!createdUser) {
        throw new APIError(500, " Something went wrong ") // because this time it was our mistake that we did not get it correct
    }


    //step 10 Sab kuch check karne ke baad now is the time for returningg respone 

    return res.status(201).json(
        new Apiresponse(201, "user created succefully")  // look api response was made already thats why we need not 
        // to do the .json({message:}) , just pass in new api response 
    )









})

const loginUser = asyncHandler(async (req, res) => {
    //tasks that are we going to perform is 
    //1. req body se data lena 
    //2.username and email ko lena
    //3.agr milgaya toh password check karna
    //4.agar check hogya then checking the access token and refresh token{This is the main part is that sab kuch milne ke baad bhi check that access token and refresh token is correct}
    //as these methods are already written in user model.js
    //5.send the cookies 

    const { email, username, password } = req.body() //jonsa data lena hai
    if (!(username || email)) {
        throw new APIError(400, "username or email is required");
    }
    //1.This was the first step ki if we have the fields that we wanted ...

    //2 Now we will be checking that to those particular fields user exsists or not 


    const user = await User.findOne({ email }) // Since assesing the database therefor using of await
    //ANOTHERWAY
    // user.findOne({$or:[{username} , {email}]})  // Ki agar inme se koi ek bhi miljaye.. 

    if (!user) {
        throw new APIError(404, "User doesnot exsist");
    }

    //Yahan tak mughe user toh mil chuka hai 



    const isPasswordValid = await user.isPasswordCorrect(password)//This is CUSTOM Password we had made in ourself that too in model .js..
    //User se no accessing because not a mongoDB query // But that one that we had made specially in user model 

    if (!isPasswordValid) {
        throw new APIError(401, "Invalid creedentrials")


    }

    //Yahan tak we have found the user as well as its password is also correct 

    //ACCES TOKEN AND REFRESH TOKEN WAALA KAAM MANY TIMES IS DONE THEREFORE USKA FUNCTION HII BANALO


    //Since woh function bana hua hai accessing it here

    const { accessToken, refreshToken } = await generateAcessandrefreshToken(user._id)

    //Now we got the tokens as well therefore we now moving to COOKIES

    const LoggedInUser = await User.findById(user._id).select("-password-refreshToken")

    //Sending the cookies syntax is need to send some options that too as an object 

    const options = {
        httpOnly: true,
        secure: true
    }
    //Cookie sending ka particular syntax hai ki .cookie .cookie laga kar send karte jaao

    return res.status(200).cookie("accessToken", accessToken, options).cookie("refreshToken", refreshToken, options).json(
        new Apiresponse(200, {
            user: LoggedInUser, accessToken, refreshToken
        }, "User LoggedIn Succesfully ")

    )








})

//LOGIN USER LIKE HII LOGOUT USER MAKING NOW

const logoutUser = asyncHandler(async (req, res) => {
    //Logout  mein NO acess of USER
    //MIDDLEWARE needs to be made 

    //Jab user logout par click kare toh kya karna hai 

    //sabse pehle toh uski cookie clear kardo 

    //what to do in logoutUser = 
    //cookie removal ,
    //ref


    user.findByIdAndUpdate(req.user._id,
        {
            $set: { refreshToken: undefined },


        })
    const options = {
        httpOnly: true,
        secure: true
    }
    return res.status(200).clearCookie("accessToken", options).clearCookie("refreshToken", options).json(new Apiresponse(200, {}, "UserLogged Out Successfully "))

    // Syntax hii is type ka hai clear cookie keliye .clearcookie , .clearcookie baar baar call kar rahe hai 
})


//Until now we have the user loged in and user logout in which we are checking and if valid then clearing out the user logged out that is logout user 

// But now we are making how to get the refresh token or access token refreshed as well 

const refreshAccessToken = asyncHandler(async (req, res) => {
    //refresh token toh lena padega 
    //taking the refresh token from the cookies
    const incomingRefreshToken = req.cookies.refreshToken || req.body.refreshToken // Agar user mobile se aaya hua toh body se refresh token milega 

    //1. agar mila hii nahi toh throw erro kardo 
    if (!incomingRefreshToken) {
        throw new APIError(401, "Unauthorized request")
    }
    //verifying the refresh token with the help of jwt 

    try {
        const decodedToken = JsonWebTokenError.verify(incomingRefreshToken, process.env.REFRESH_TOKEN_SECRET)



        const user = await user.findById(decodedToken?._id)
        if (!user) {
            throw new APIError(401, "Invalid refersh Token  ")
        }

        //Matlab ab hamara token valid hii hona chahiye therefore checking ki token validity

        if (incomingRefreshToken !== user?.refreshToken) {
            throw new APIError(401, "Refresh token is expired or used ")

        }
        //abb verify hogaya therefore  making the new acces token now 

        // Making the new refresh token therefore cookies mein we are sending 

        const options = {
            httpOnly: true,
            secure: true
        }

        const accessToken, newRefreshToken = generateAccessAndRefreshToken(user._id)
        return res.status(200)
            .cookie("accessToken ", accessToken, options)
            .cookie("refrehToken", refreshToken, options)
            .json(
                new Apiresponse(200, { accessToken, refrehToken: newrefreshToken },
                    "Access Token is refreshed"
                )
            )
    } catch (error) {
        throw new APIError("An error occured")
    }



})
//writting
//UPDATE CONTROLLERS
//1. Passwordchange
const changePassword = asyncHandler(async (req, res) => {
    const { oldPassword, newPassword } = req.body;
    const user = await User.findById(req.user?._id);
    const isPasswordCorrect = await user.isPasswordCorrect(oldPassword);
    //as is password correct we have already made the function therefore usmein hii automatically
    //HASH , Bcrypt karke password ban jata hai as we already made this functionality above top be used later and that too directly 
    if (!isPasswordCorrect) {
        throw new APIError(400, "Password is Wrong");
    }
    user.password = newPassword;
    await user.save({ validateBeforeSave: false })
    return res
        .status(200)
        .json(new Apiresponse(200, {}, "Password changed succefully "))

})
//2.Making a controller to get the current user 

const getCurrentUser = asyncHandler(
    async (res, req) => {
        return res.
            status(200) //Actually we have built one middleware that always add everything into req regarding the user
            .json(new Apiresponse(200, req.user, "Current user is found successfully"))
    }
)

//3. Making an controller for updating the 

const updateaccountDetails = asyncHandler(
    async (res, req) => {
        //It totally depends on us that for what things we will be allowing them to update
        //like for changing the Email and FUL Name

        //step 1 taking the user input from frontend

        const { fullname, email } = req.body

        if (!fullname || !email) {
            throw new APIError(400, "Pls enter the full name and email as well");

        }

        //step 2 now user ke account mein changes kardena hota hai

        const user = await User.findByIdAndUpdate(req.user._id, {
            $set: {
                fullname,
                email
            }
        },
            {
                new: true
            }
        ).select("-password");
        return res
            .status(200)
            .json(new Apiresponse(200, "User Account updated succefully"))


    }
)
//this was updating the Text base THings now the updation of FILE BASED will be below

//updating avatar;

const avatarUpdate = asyncHandler(async (res, req) => {
    //File chahiye thii toh files mein multer middleware hai that will give local path
    const avatarlocalPath = req.files?.path;

    if (!avatarlocalPath) {
        throw new APIError(400, "Avatar File Missing");
    }

    const avatar = await uploadOnCloudinary(avatarlocalPath)

    //This means we have the avatar localPath uto this therefor using the function upload on cloudinary

    if (!avatar.url) {
        throw new APIError(400, "SOme error while uploading the photo on cloudinary");
    }

    //url bhi milgayi therfore now just update it in the database the url

    const user = await User.findByIdAndUpdate(req.user?._id, {
        $set: {
            avatar: avatar.url

        }
    }, {
        new: true
    }).select("-password")
    return
    res.status(200).json(new Apiresponse(200, user, "Avatar image updated succefully"))
})

//Updating the CoverImage

///100percent same like avatar updation just changing avatar name  ,location with the cover image 

const updateCoverImage = asyncHandler(async (req, res) => {
    const coverImageLocalPath = req.files?.path

    if (!coverImageLocalPath) {
        throw new APIError(400, "Cover image path is not there")
    }

    const coverImage = await uploadOnCloudinary(coverImageLocalPath);

    if (!coverImage) {
        throw new APIError(400, "error while uploading on cover image")
    }

    //sabkuch thik hua not just uploading on the database

    const user = await User.findByIdAndUpdate(req.user?._id, {
        $set: {
            coverimage: coverImage.url
        }
    }, {
        new: true
    })
    return res.status(200).json(new Apiresponse(200, user, "cover image update succefully"))
})

const userChannelProfile = asyncHandler(async (res, req) => {
    // The first step is ti get the username from the url and also checking wether that username is correct or not 

    const { username } = req.params

    if (!username) {
        throw new APIError(400, "Invalid Username");
    }

    const channel = await User.aggregate([{
        $match: {
            username: username?.toLowerCase()

        }, 
        { // This is the first pipeline that selects a chaanel and on the basis of that give all the 
        //documents that have the subscriberin in which the particular channel is fixed
        $lookup: {
            from: "subscriptions",
            localFeild: "-id",
            foreignField: "channel",//gives all the document but have not counted them yet 
            as: "subscribers"

        }
    },
    {
        //second pipeline that gives all the documents that i hae subscrtibed to
        $lookup: {
            from: "subscriptions",
            localFeild: "-id",
            foreignField: "subscribers",
            as: "subscribedTo"
        }
        //till now we get tall the documnets 
    },
    //since for sending at frontend new fields are need to be made

    {
        $addfield: {
            subscriberCount: {
                $size: "$subscribers" // this is rfer to count the subscriber document that i s
                //we have written in 'as' it refers to that subscriber
            },
            channelSubscribedTo: {
                $size: "subscribedTo"
            },

            isSubscribed: {
                $cond: {
                    if: {
                        $in: [req.user?._id, ("$subscribers.subscriber")]
                    },
                    then: true, // sending tru opr false message to frontend by checking in database 
                    else: false
                }
            }
        }
        //One more fiels is to be sent to frontend to show subscribed button as subscribed or not

    },
    {
        $project: {
            username: 1,
            fullname: 1,
            avatar: 1,
            subscribertCount: 1,
            channelSubscribedTo: 1,
            isSubscribed: 1

        }
    } 
    }])

if (!channel?.length) {
    throw new APIError(404, "Channel do not exsist");
}
return res
    .status(200)
    .json(new Apiresponse(200, channel[0], "Details fetched Succefully"))

          //Aggregate pipelines always return multiple array but needed array is the first one only


})

//this pipeline is ready as it gives us all the things that is required

// Second examaple of creating a pipeline that consists of pipeline in it as well or nested Pipeline

const getWatchHistory = asyncHandler(async(res, req => {
    const user = await User.aggregate({
        {
            $match: {
                _id: new Mongoose.Types.objectIdd
            }
        },
        {
            $lookup: {
                from: "videos",
                localfield: "watchHistory", //abhi hum videos mein hein and we need to join it with watch history
                foreignField: "_id",
                as: "watchingHistory",


            },
            pipeline: [
                {
                    $lookup: {
                        from: "videos",
                        localFeild: "owner", //watch history ke andar jaake owner hai jo ki user 
                        //ke saath attach karna hota hai 
                        foreignField: "_id",
                        as: "videoOwnerDetails"
                    }
                }

            ],
            pipeline: [{
                $project: {
                    fullname: 1, //we are making pile more in this
                    avatar: 1,
                    username: 1,
                }
            }]
        },
        {
            $addfield: {
                owner: {
                    $first: "$owner"// for good frontend that ki we are sending the first element only 
                    //because aggregate pipeline will return multiple arrays and we need the first one onlu 

                }
            }
        } 

       
    })

    return res  // in response also we are sending only the first element only 
    .status(200)
    .json(new Apiresponse(200, owner[0], "Watch history fetched succefully"));  


}))

//Most of the controllers are made now just going in routes to make their particular routes


export default { registerUser, loginUser, refreshAccessToken, changePassword, getCurrentUser, updateaccountDetails, updateCoverImage, avatarUpdate, getWatchHistory, userChannelProfile }
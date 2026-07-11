const asyncHandler = (requestHandler) => {
    return (req, res, next) => {
        Promise.resolve(requestHandler(req, res, next))
            .catch((err) => next(err))
    }
}

export default asyncHandler


//ANOTHER METHOD USING TRY CATCH

// const asyncHandlerTwo = (fn) => async (req, res, next) => {
//     try {
//         await (fn(req, res, next))
//     }
//     catch (error) {
//         res.status(err.code || 500).json({ // Specially writting this for handling the frontend
//             success: false,
//             message: err.message
//         })
//     }
// }
// //export default asyncHandlerTwo


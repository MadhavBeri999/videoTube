import mongoose, { Schema } from "mongoose";
// import mongoose-aggregate-paginate-v2 from "mongoose-aggregate-paginate-v2"
const videoSchema = new Schema({
    videofile: {
        type: String, //Cloudnary url we will be taking 
        required: true
    },
    thumbnail: {
        type: String,  //Cloudnary url we will be taking
        required: true
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    duration: {
        default: true,
        type: Number
    },
    views: {
        type: Number,
        default: 0
    },
    isPublished: {
        type: Boolean,
        ref: User
    }
}, {
    timestamps: true

})

videoSchema.plugin(mongoose - aggregate - paginate - v2)
export default videoSchema = mongoose.model("videoSchema", video)
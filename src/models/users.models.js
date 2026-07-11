import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const userSchema = new Schema(
    {
        username: {
            type: String,
            unique: true,
            trim: true,
            index: true,
            lowercase: true,
            required: true
        },

        email: {
            type: String,
            unique: true,
            required: true
        },

        fullname: {
            type: String,
            required: true
        },

        avatar: {
            type: String,
            required: true
        },

        coverimage: {
            type: String
        },

        watchHistory: [{
            type: Schema.Types.ObjectId,
            ref: "video"
        }],

        password: {
            type: String,
            required: [true, "Pls enter a strong password"]
        },

        refreshToken: {
            type: String
        }
    },
    { timestamps: true }
);

// HASH PASSWORD
userSchema.pre("save", async function () {
    if (!this.isModified("password")) return;

    this.password = await bcrypt.hash(this.password, 10);
});

// CHECK PASSWORD
userSchema.methods.isPasswordCorrect = async function (password) {
    return bcrypt.compare(password, this.password);
};

// ACCESS TOKEN
userSchema.methods.generateAccessToken = function () {
    return jwt.sign(
        {
            _id: this._id,
            email: this.email,
            username: this.username,
            fullname: this.fullname
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY
        }
    );
};

// REFRESH TOKEN
userSchema.methods.generateRefreshToken = function () {
    return jwt.sign(
        {
            _id: this._id
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY
        }
    );
};

export const user = mongoose.model("user", userSchema);
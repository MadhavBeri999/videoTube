// utils/cloudinary.js

import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});
console.log("CLOUD NAME:", process.env.CLOUDINARY_CLOUD_NAME);

console.log("API KEY:", process.env.CLOUDINARY_API_KEY);

console.log("API SECRET:", process.env.CLOUDINARY_API_SECRET);
const uploadOnCloudinary = async (localFilePath) => {
    try {

        if (!localFilePath) return null;

        const normalizedPath =
            localFilePath.replace(/\\/g, "/");

        console.log("Uploading:", normalizedPath);

        const result =
            await cloudinary.uploader.upload(
                normalizedPath,
                {
                    resource_type: "auto",
                    timeout: 60000
                }
            );

        console.log(
            "File uploaded successfully"
        );

        console.log(result.url);

        fs.unlinkSync(localFilePath);

        return result;

    } catch (error) {

        console.log(
            "Cloudinary Upload Error",
            error
        );

        if (
            localFilePath &&
            fs.existsSync(localFilePath)
        ) {
            fs.unlinkSync(localFilePath);
        }

        return null;
    }
};

export default uploadOnCloudinary;
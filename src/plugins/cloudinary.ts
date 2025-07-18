import { v2 as cloudinary } from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";

import { thirdPartyConfig } from "@config";

cloudinary.config({
  cloud_name: thirdPartyConfig.CLOUD_STORAGE.CLOUDINARY_CLOUD_NAME,
  api_key: thirdPartyConfig.CLOUD_STORAGE.CLOUDINARY_API_KEY,
  api_secret: thirdPartyConfig.CLOUD_STORAGE.CLOUDINARY_API_SECRET,
});

const storage = new CloudinaryStorage({
  cloudinary,
  params: (req, file) => ({
    folder: "products",
    allowed_formats: ["jpg", "png", "jpeg", "gif"],
    public_id: file.originalname.split(".")[0],
  }),
});

export { cloudinary, storage };

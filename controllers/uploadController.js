const streamifier = require("streamifier");
const cloudinary = require("../config/cloudinary");
const asyncHandler = require("../utils/asyncHandler");

/**
 * Upload buffer to Cloudinary using upload_stream
 */
const uploadBufferToCloudinary = (buffer, options = {}) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      options,
      (error, result) => {
        if (error) {
          return reject(error);
        }
        resolve(result);
      }
    );

    streamifier.createReadStream(buffer).pipe(uploadStream);
  });
};

/**
 * POST /api/upload/single
 * multipart/form-data
 * field: file
 */
exports.uploadSingle = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error("No file provided");
  }

  const folder =
    req.body.folder || process.env.CLOUDINARY_FOLDER || "neurovihar";
  const resourceType = req.body.resource_type || "auto";

  const result = await uploadBufferToCloudinary(req.file.buffer, {
    folder,
    resource_type: resourceType,
  });

  res.status(201).json({
    success: true,
    data: {
      publicId: result.public_id,
      url: result.secure_url,
      resourceType: result.resource_type,
      format: result.format,
      bytes: result.bytes,
      width: result.width,
      height: result.height,
      duration: result.duration || null,
    },
  });
});

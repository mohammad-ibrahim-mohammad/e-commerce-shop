import catchAsync from "../utils/asyncHandler.js";
import sharp from "sharp";

const resizeUserAvatar = catchAsync(async (req, res, next) => {
  if (!req.file) return next();

  const filename = `${Date.now()}-${Math.random()}.jpeg`;

  await sharp(req.file.buffer)
    .resize(500, 500)
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(`src/public/images/users/${filename}`);

  req.body.avatar = filename;

  next();
});

export default resizeUserAvatar;

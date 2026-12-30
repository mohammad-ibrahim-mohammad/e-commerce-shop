import multer from "multer";
import sharp from "sharp";

import BrandRepo from "../repositories/brand-repo.js";
import catchAsync from "../utils/asyncHandler.js";

const multerStorage = multer.memoryStorage();

const multerFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image")) {
    cb(null, true);
  } else {
    cb(new Error("Not an image! Please upload only images"), false);
  }
};

const upload = multer({
  storage: multerStorage,
  fileFilter: multerFilter,
});

export const uploadBrandImage = upload.single("image");
export const resizeBrandImage = catchAsync(async (req, res, next) => {
  if (!req.file) return next();

  const filename = `${req.params?.brandId || "brand"}-${Date.now()}.jpeg`;

  await sharp(req.file.buffer)
    .resize({
      width: 1200,
      height: 1200,
      fit: "inside",
      withoutEnlargement: true,
    })
    .jpeg({ quality: 75, mozjpeg: true })
    .toFile(`src/public/images/brands/${filename}`);

  req.body.image = filename;

  next();
});

export const getBrands = catchAsync(async (req, res) => {
  const brands = await BrandRepo.find();

  res.status(200).json({
    status: "success",
    results: brands.length,
    data: { brands },
  });
});

export const getBrand = catchAsync(async (req, res) => {
  const brand = await BrandRepo.findById(req.params.brandId);

  if (!brand) {
    return res.status(404).json({
      status: "fail",
      message: "Brand not found",
    });
  }

  res.status(200).json({
    status: "success",
    data: { brand },
  });
});

export const createBrand = catchAsync(async (req, res) => {
  const { name, image } = req.body;

  if (!name || !name.trim()) {
    return res.status(400).json({
      status: "fail",
      message: "Brand name is required",
    });
  }

  const brand = await BrandRepo.insert(name.trim(), image);

  res.status(201).json({
    status: "success",
    data: { brand },
  });
});

export const updateBrand = catchAsync(async (req, res) => {
  const { name, image } = req.body;

  if (!name || !name.trim()) {
    return res.status(400).json({
      status: "fail",
      message: "Brand name is required",
    });
  }

  const brand = await BrandRepo.update(req.params.id, name.trim(), image);

  if (!brand) {
    return res.status(404).json({
      status: "fail",
      message: "Brand not found",
    });
  }

  res.status(200).json({
    status: "success",
    data: { brand },
  });
});

export const deleteBrand = catchAsync(async (req, res) => {
  const brand = await BrandRepo.delete(req.params.id);

  if (!brand) {
    return res.status(404).json({
      status: "fail",
      message: "Brand not found",
    });
  }

  res.status(200).json({
    status: "success",
    data: { brand },
  });
});

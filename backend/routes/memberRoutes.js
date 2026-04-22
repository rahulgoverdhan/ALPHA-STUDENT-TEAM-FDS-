const express = require("express");
const multer = require("multer");
const path = require("path");

const Member = require("../models/Member");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, path.join(__dirname, "..", "uploads"));
  },
  filename: (_req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const ext = path.extname(file.originalname);
    cb(null, `${uniqueSuffix}${ext}`);
  },
});

const fileFilter = (_req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/jpg"];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only JPG, JPEG, PNG, and WEBP images are allowed"));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});

router.post("/", upload.single("image"), async (req, res, next) => {
  try {
    const { name, role, email, details } = req.body;

    if (!name || !role || !email) {
      return res.status(400).json({ message: "Name, role, and email are required" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Profile image is required" });
    }

    const member = await Member.create({
      name,
      role,
      email,
      details: details || "",
      image: req.file.filename,
    });

    return res.status(201).json(member);
  } catch (error) {
    return next(error);
  }
});

router.get("/", async (_req, res, next) => {
  try {
    const members = await Member.find().sort({ createdAt: -1 });
    return res.json(members);
  } catch (error) {
    return next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const member = await Member.findById(req.params.id);

    if (!member) {
      return res.status(404).json({ message: "Member not found" });
    }

    return res.json(member);
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid member ID" });
    }
    return next(error);
  }
});

module.exports = router;

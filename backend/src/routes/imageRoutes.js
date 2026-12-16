import express from "express";
import mongoose from "mongoose";
import { getGridFSBucket } from "../config/gridfs.js";

const router = express.Router();

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid image ID",
      });
    }

    const bucket = getGridFSBucket();
    const downloadStream = bucket.openDownloadStream(new mongoose.Types.ObjectId(id));

    downloadStream.on("error", (error) => {
      console.error("Image stream error:", error);
      return res.status(404).json({
        success: false,
        message: "Image not found",
      });
    });

    res.set("Content-Type", "image/jpeg");
    downloadStream.pipe(res);
  } catch (error) {
    console.error("Get image error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve image",
      error: error.message,
    });
  }
});

export default router;

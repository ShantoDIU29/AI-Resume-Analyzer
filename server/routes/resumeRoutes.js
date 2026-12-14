
import express from "express";
import multer from "multer";
import { PDFParse } from "pdf-parse";
import ai from "../config/gemini.js";
import resumePrompt from "../config/resumePrompt.js";

const router = express.Router();

// Store uploaded PDF temporarily in memory
const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files are allowed!"));
    }
  },
});

// PDF Upload and Text Extraction API
router.post(
  "/analyze",
  upload.single("resume"),
  async (req, res) => {
    let parser;

    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "Please upload a PDF resume.",
        });
      }

      // Check actual PDF file signature
      const signature = req.file.buffer
        .subarray(0, 5)
        .toString();

      if (signature !== "%PDF-") {
        return res.status(400).json({
          success: false,
          message: "Invalid PDF file.",
        });
      }

      // Create PDF parser
      parser = new PDFParse({
        data: req.file.buffer,
      });

      // Extract text
      const result = await parser.getText();

      const extractedText = result.text.trim();

      if (!extractedText) {
        return res.status(422).json({
          success: false,
          message:
            "No readable text found. This PDF may be scanned.",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Resume text extracted successfully!",
        fileName: req.file.originalname,
        totalPages: result.total,
        extractedText,
      });

    } catch (error) {
      console.error("PDF extraction error:", error.message);

      return res.status(500).json({
        success: false,
        message: "Unable to process this PDF.",
      });

    } finally {
      if (parser) {
        await parser.destroy();
      }
    }
  }
);

export default router;

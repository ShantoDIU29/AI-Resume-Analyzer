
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
    message: "No readable text found in this PDF.",
  });
}

// Send resume text to Gemini AI
const response = await ai.models.generateContent({
  model: "gemini-3.8-flash",
  contents: resumePrompt(extractedText),
  config: {
    responseMimeType: "application/json",
    temperature: 0.2,
  },
});

// Get AI response
const aiText = response.text;

if (!aiText) {
  throw new Error("Gemini returned an empty response.");
}

// Convert JSON text into JavaScript object
const analysis = JSON.parse(aiText);

// Validate AI response
if (
  typeof analysis.score !== "number" ||
  analysis.score < 0 ||
  analysis.score > 100
) {
  throw new Error("Invalid AI analysis result.");
}

// Send final response to frontend
return res.status(200).json({
  success: true,
  message: "Resume analyzed successfully!",
  fileName: req.file.originalname,
  totalPages: result.total,
  analysis,
});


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

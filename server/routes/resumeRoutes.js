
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

const isTransientGeminiError = (error) => {
  const status = error?.status || error?.error?.status;
  const code = error?.code || error?.error?.code;
  const message = error?.message || error?.error?.message || "";

  return (
    code === 429 ||
    code === 503 ||
    status === "UNAVAILABLE" ||
    status === "RESOURCE_EXHAUSTED" ||
    /(?:429|503|UNAVAILABLE|RESOURCE_EXHAUSTED|high demand)/i.test(message)
  );
};

const wait = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

const generateResumeAnalysis = async (resumeText) => {
  const models = [
    process.env.GEMINI_MODEL,
    "gemini-3.5-flash-lite",
  ].filter((model, index, list) =>
    model && list.indexOf(model) === index
  );

  let lastError;

  for (const model of models) {
    for (let attempt = 1; attempt <= 3; attempt += 1) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents: resumePrompt(resumeText),
          config: {
            responseMimeType: "application/json",
            temperature: 0.2,
          },
        });

        return response.text;
      } catch (error) {
        lastError = error;

        if (!isTransientGeminiError(error) || attempt === 3) {
          break;
        }

        await wait(attempt * 2000);
      }
    }
  }

  throw lastError;
};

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

      const aiText = await generateResumeAnalysis(extractedText);

      if (!aiText) {
        throw new Error("Gemini returned an empty response.");
      }

      const cleanedText = aiText
        .replace(/^```(?:json)?\s*/i, "")
        .replace(/\s*```$/, "")
        .trim();

      let analysis;

      try {
        analysis = JSON.parse(cleanedText);
      } catch {
        throw new Error("Gemini returned invalid JSON.");
      }

      if (
        typeof analysis.score !== "number" ||
        analysis.score < 0 ||
        analysis.score > 100
      ) {
        throw new Error("Invalid AI analysis result.");
      }

      return res.status(200).json({
        success: true,
        message: "Resume analyzed successfully!",
        fileName: req.file.originalname,
        totalPages: result.total,
        analysis,
      });
    } catch (error) {
      console.error("PDF extraction error:", error.message);

      if (isTransientGeminiError(error)) {
        return res.status(503).json({
          success: false,
          message:
            "The AI service is currently busy. Please try again in a moment.",
        });
      }

      return res.status(500).json({
        success: false,
        message: error.message || "Unable to process this PDF.",
      });

    } finally {
      if (parser) {
        await parser.destroy();
      }
    }
  }
);

export default router;

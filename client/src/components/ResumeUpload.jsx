
import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";

import {
  UploadCloud,
  FileText,
  X,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

function ResumeUpload({ onResult }) {
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle PDF upload and validation
  const onDrop = useCallback(
    (acceptedFiles, rejectedFiles) => {
      setError("");

      if (rejectedFiles.length > 0) {
        const rejection = rejectedFiles[0];
        const errorCode = rejection.errors[0]?.code;

        if (errorCode === "file-too-large") {
          setError("File size must be less than 5 MB.");
        } else if (errorCode === "file-invalid-type") {
          setError("Only PDF files are allowed.");
        } else if (errorCode === "too-many-files") {
          setError("Please upload only one PDF file.");
        } else {
          setError("Unable to upload this file. Please try again.");
        }

        return;
      }

      if (acceptedFiles.length > 0) {
        setFile(acceptedFiles[0]);
        onResult(null);
      }
    },
    [onResult]
  );

  // React Dropzone configuration
  const {
    getRootProps,
    getInputProps,
    isDragActive,
    open,
  } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
    },
    maxSize: 5 * 1024 * 1024,
    multiple: false,
    noClick: true,
    noKeyboard: true,
  });

  // Remove uploaded file
  const removeFile = () => {
    if (loading) return;

    setFile(null);
    setError("");
    onResult(null);
  };

  // Analyze resume using backend API
  const handleAnalyze = async () => {
    if (!file) {
      setError("Please upload your resume first.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      onResult(null);

      const formData = new FormData();
      formData.append("resume", file);

const API_BASE_URL = import.meta.env.VITE_API_URL || "";

const response = await fetch(
  `${API_BASE_URL}/api/resume/analyze`,
  {
    method: "POST",
    body: formData,
  }
);

      const responseText = await response.text();

      let data;

      try {
        data = responseText ? JSON.parse(responseText) : null;
      } catch {
        throw new Error(
          `The server returned an invalid response (${response.status}).`
        );
      }

      if (!response.ok) {
        throw new Error(
          data?.message ||
            `The server returned status ${response.status}. Check that the backend is running.`
        );
      }

      if (!data || typeof data !== "object") {
        throw new Error(
          "The server returned an empty response. Please try again."
        );
      }

      onResult(data);
    } catch (error) {
      setError(
        error instanceof TypeError
          ? "Cannot connect to the backend server. Please start the server and try again."
          : error.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="upload"
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
    >
      {/* Header */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
            <UploadCloud size={19} />
          </span>

          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Upload a resume
            </h2>

            <p className="mt-0.5 text-xs text-slate-500">
              PDF format, up to 5 MB
            </p>
          </div>
        </div>

        <span className="hidden rounded-full bg-slate-100 px-3 py-1 text-[10px] font-medium text-slate-500 sm:inline-flex">
          AI-powered review
        </span>
      </div>

      {/* Upload Area */}
      <div
        {...getRootProps()}
        aria-label="Choose or drop a PDF resume"
        className={`rounded-xl border border-dashed px-4 py-4 transition sm:px-5 ${
          isDragActive
            ? "border-indigo-500 bg-indigo-50"
            : "border-slate-300 bg-slate-50/70 hover:border-indigo-300"
        }`}
      >
        <input {...getInputProps()} />

        {file ? (
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-700 shadow-sm">
              <FileText size={19} />
            </span>

            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-slate-800">
                {file.name}
              </p>

             <p className="mt-1 flex items-center gap-1 text-[11px] font-medium text-emerald-700">
  <CheckCircle size={13} />
  PDF uploaded successfully · {(file.size / 1024 / 1024).toFixed(2)} MB
</p>
            </div>

            <button
              type="button"
              onClick={removeFile}
              disabled={loading}
              className="rounded-lg p-2 text-slate-400 transition hover:bg-white hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Remove resume"
            >
              <X size={17} />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 py-2 text-center sm:flex-row sm:text-left">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-indigo-700 shadow-sm">
              <UploadCloud size={19} />
            </span>

            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-slate-700">
                {isDragActive
                  ? "Drop your resume here"
                  : "Choose a resume to analyze"}
              </p>

              <p className="mt-1 text-[11px] text-slate-500">
                Drag and drop your PDF, or browse files
              </p>
            </div>

            <button
              type="button"
              onClick={open}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[11px] font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-700"
            >
              Browse files
            </button>
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <p
          role="alert"
          className="mt-3 flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700"
        >
          <AlertCircle size={15} />
          {error}
        </p>
      )}

      {/* Analyze Button */}
      <div className="mt-4 flex justify-end">
        <button
          type="button"
          onClick={handleAnalyze}
          disabled={!file || loading}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
        >
          <UploadCloud size={15} />

          {loading
            ? "AI is analyzing your resume..."
            : "Analyze resume"}
        </button>
      </div>

      {/* Loading Animation */}
      {loading && (
        <div
          role="status"
          aria-live="polite"
          className="mt-4 rounded-xl border border-indigo-100 bg-indigo-50 p-4 text-center"
        >
          <div className="mx-auto mb-3 h-7 w-7 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-700"></div>

          <p className="text-sm font-semibold text-indigo-800">
            AI is analyzing your resume
          </p>

          <p className="mt-1 text-xs text-indigo-600">
            Please wait while Gemini AI reviews your skills and experience.
          </p>
        </div>
      )}
    </section>
  );
}

export default ResumeUpload;

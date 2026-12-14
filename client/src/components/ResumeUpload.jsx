
import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";

import {
  UploadCloud,
  FileText,
  X,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

function ResumeUpload() {
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
const [result, setResult] = useState(null);

  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    setError("");

    if (rejectedFiles.length > 0) {
      setError("Please upload a valid PDF file under 5 MB.");
      return;
    }

    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive, open } =
    useDropzone({
      onDrop,
      accept: {
        "application/pdf": [".pdf"],
      },
      maxSize: 5 * 1024 * 1024,
      multiple: false,
      noClick: true,
      noKeyboard: true,
    });

  const removeFile = () => {
    setFile(null);
    setError("");
  };

 
const handleAnalyze = async () => {
  if (!file) {
    setError("Please upload your resume first.");
    return;
  }

  try {
    setLoading(true);
    setError("");
    setResult(null);

    // Create FormData
    const formData = new FormData();

    formData.append("resume", file);

    // Send PDF to backend
    const response = await fetch("/api/resume/analyze", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Upload failed!");
    }

    setResult(data);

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
    <section id="upload" className="py-20 px-6 bg-indigo-50">
      <div className="max-w-3xl mx-auto">

        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900">
            Analyze Your Resume
          </h2>

          <p className="text-gray-600 mt-3">
            Upload your PDF resume and get AI-powered feedback.
          </p>
        </div>

        <div
          {...getRootProps()}
          className={`bg-white border-2 border-dashed rounded-2xl p-10 text-center transition ${
            isDragActive
              ? "border-indigo-600 bg-indigo-50"
              : "border-gray-300"
          }`}
        >
          <input {...getInputProps()} />

          {!file ? (
            <>
              <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5">
                <UploadCloud size={30} className="text-indigo-600" />
              </div>

              <h3 className="text-xl font-semibold text-gray-800">
                {isDragActive
                  ? "Drop your resume here"
                  : "Drag & Drop Your Resume"}
              </h3>

              <p className="text-gray-500 mt-3">
                or click the button below to browse files
              </p>

              <button
                type="button"
                onClick={open}
                className="mt-6 bg-indigo-600 text-white px-7 py-3 rounded-lg hover:bg-indigo-700"
              >
                Browse Files
              </button>

              <p className="text-gray-400 text-sm mt-5">
                Supported format: PDF | Maximum size: 5 MB
              </p>
            </>
          ) : (
            <div className="flex items-center gap-4 text-left">
              <div className="bg-indigo-100 p-4 rounded-xl">
                <FileText className="text-indigo-600" size={30} />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-800 truncate">
                  {file.name}
                </h3>

                <p className="text-gray-500 text-sm mt-1">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>

                <p className="text-green-600 text-sm mt-1 flex items-center gap-1">
                  <CheckCircle size={15} />
                  PDF uploaded successfully
                </p>
              </div>

              <button
                type="button"
                onClick={removeFile}
                className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                aria-label="Remove file"
              >
                <X size={22} />
              </button>
            </div>
          )}
        </div>

        {error && (
          <p className="text-red-600 mt-4 flex items-center justify-center gap-2">
            <AlertCircle size={18} />
            {error}
          </p>
        )}

        <div className="text-center mt-7">
         <button
  onClick={handleAnalyze}
  disabled={!file || loading}
  className="bg-indigo-600 text-white px-10 py-4 rounded-xl font-semibold hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
>
  {loading ? "Analyzing..." : "Analyze Resume"}
</button>
{result && (
  <div className="mt-8 bg-white p-6 rounded-xl border">
    <h3 className="text-xl font-bold text-green-600 mb-3">
      Resume Text Extracted Successfully!
    </h3>

    <p className="text-gray-600 mb-2">
      File: {result.fileName}
    </p>

    <p className="text-gray-600 mb-4">
      Total Pages: {result.totalPages}
    </p>

    <h4 className="font-semibold mb-2">
      Extracted Resume Text:
    </h4>

    <pre className="bg-gray-50 p-4 rounded-lg text-sm whitespace-pre-wrap break-words max-h-80 overflow-y-auto">
      {result.extractedText}
    </pre>
  </div>
)}
        </div>

      </div>
    </section>
  );
}

export default ResumeUpload;
